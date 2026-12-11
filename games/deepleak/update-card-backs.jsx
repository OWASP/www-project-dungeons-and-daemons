// Set deepLeakBackUpdate to { inputPath, outputPath, type } before running.
(function () {
    var options = $.global.deepLeakBackUpdate;
    if (!options) throw Error("Card-back update options are missing.");
    var input = File(options.inputPath);
    var output = options.outputPath;
    var root = Folder(File($.fileName).parent.fsName + "/../..");
    var dfd = options.type === "dfd";
    var system = options.type === "system";
    var architecture = options.type === "architecture";
    var category = dfd ? "DFD DIAGRAMS" : (system ? "SYSTEM DESCRIPTION" :
        (architecture ? "ARCHITECTURE BREAKDOWN" : "CHEAT SHEETS"));
    var oldInteraction = app.scriptPreferences.userInteractionLevel;
    var oldRange = app.pdfExportPreferences.pageRange;
    var oldSpreads = app.pdfExportPreferences.exportReaderSpreads;
    var doc;

    function diagramName(front) {
        if (front.rectangles.length !== 1 || front.rectangles[0].allGraphics.length !== 1)
            throw Error("Unexpected diagram on page " + front.name);
        var link = front.rectangles[0].allGraphics[0].itemLink;
        var slug = link.name.replace(/\.pdf$/i, "");
        if (slug === "deepleak") return "DeepLeak - Fleet Overview";
        var guide = File(root.fsName + "/cheatsheets/deepleak/" + slug + ".md");
        guide.encoding = "UTF-8";
        if (!guide.open("r")) throw Error("Cannot read " + guide.fsName);
        var text = guide.read();
        guide.close();
        var match = text.match(/^# (.+?)\s+\u2014\s+Game Master Guide/m);
        if (!match) throw Error("Missing robot name in " + guide.fsName);
        return match[1];
    }

    function getPanel(page, label) {
        var b = label.geometricBounds;
        for (var i = 0; i < page.rectangles.length; i++) {
            var rect = page.rectangles[i], r = rect.geometricBounds;
            if (rect.fillColor.name === "Black" && r[0] <= b[0] && r[1] <= b[1] &&
                r[2] >= b[2] && r[3] >= b[3]) return rect;
        }
        throw Error("Missing back label panel on page " + page.name);
    }

    function addName(page, label, name, size) {
        var b = label.geometricBounds;
        var frame;
        for (var i = 0; i < page.textFrames.length; i++) {
            var candidate = page.textFrames[i], cb = candidate.geometricBounds;
            if (candidate.label === "deepLeakBackName" &&
                Math.abs(cb[0] - (b[2] - 3)) < 1 &&
                Math.abs(cb[1] - b[1]) < 1) frame = candidate;
        }
        if (!frame) frame = page.textFrames.add();
        frame.label = "deepLeakBackName";
        frame.geometricBounds = [b[2] - 3, b[1], b[2] + 35, b[3]];
        frame.contents = name;
        frame.textFramePreferences.insetSpacing = 0;
        frame.parentStory.texts[0].properties = {
            appliedFont: bold, pointSize: size, leading: size + 2,
            fillColor: white, justification: Justification.CENTER_ALIGN
        };
        if (frame.overflows) throw Error("Back name overflows: " + name);
    }

    try {
        if (!input.exists) throw Error("Missing card document: " + input.fsName);
        app.scriptPreferences.userInteractionLevel = UserInteractionLevels.NEVER_INTERACT;
        app.pdfExportPreferences.pageRange = PageRange.ALL_PAGES;
        app.pdfExportPreferences.exportReaderSpreads = false;
        doc = app.open(input, false);
        doc.viewPreferences.horizontalMeasurementUnits = MeasurementUnits.POINTS;
        doc.viewPreferences.verticalMeasurementUnits = MeasurementUnits.POINTS;
        doc.viewPreferences.rulerOrigin = RulerOrigin.PAGE_ORIGIN;
        var white = doc.swatches.itemByName("Paper");
        var bold = app.fonts.itemByName("Arial\tNarrow Bold");
        if (!bold.isValid) throw Error("Arial Narrow Bold is required.");
        if (doc.pages.length % 2 !== 0) throw Error("Expected alternating back and front pages.");
        var count = 0;
        for (var p = 0; p < doc.pages.length; p += 2) {
            var back = doc.pages[p], front = doc.pages[p + 1];
            var width = back.bounds[3] - back.bounds[1];
            var height = back.bounds[2] - back.bounds[0];
            if (dfd) {
                var master = back.appliedMaster.pages[0];
                var masterLabel;
                for (var m = 0; m < master.textFrames.length; m++)
                    if (String(master.textFrames[m].contents) === category) masterLabel = master.textFrames[m];
                if (!masterLabel) throw Error("Missing diagram back label.");
                var masterPanel = getPanel(master, masterLabel);
                var mb = masterPanel.geometricBounds;
                mb[2] = masterLabel.geometricBounds[2] + 42;
                masterPanel.geometricBounds = mb;
                addName(back, masterLabel, diagramName(front), 18);
                count++;
                continue;
            }

            var used = {};
            for (var t = 0; t < front.textFrames.length; t++) {
                var title = front.textFrames[t], content = String(title.contents);
                if (content.indexOf("PLAYER REFERENCE") < 0 &&
                    content.indexOf("HIDDEN FROM PLAYERS") < 0) continue;
                var name = content.split("\r")[0];
                var tb = title.geometricBounds;
                var row = (system || architecture) && tb[0] >= height / 2 ? 1 : 0;
                var col = system && tb[1] < width / 2 ? 1 : 0;
                var slot = row + ":" + col;
                if (used[slot]) throw Error("Duplicate front title on page " + front.name);
                used[slot] = true;
                var label;
                for (var b = 0; b < back.textFrames.length; b++) {
                    var item = back.textFrames[b], ib = item.geometricBounds;
                    if (String(item.contents) !== category) continue;
                    var backRow = (system || architecture) && ib[0] >= height / 2 ? 1 : 0;
                    var backCol = system && ib[1] >= width / 2 ? 1 : 0;
                    if (row === backRow && col === backCol) label = item;
                }
                if (!label) throw Error("Missing back for " + name);
                var panel = getPanel(back, label);
                var bounds = panel.geometricBounds;
                bounds[2] = label.geometricBounds[2] + 42;
                panel.geometricBounds = bounds;
                addName(back, label, name, system ? 16 : 18);
                count++;
            }
        }
        if (count !== (dfd ? 18 : 17))
            throw Error("Unexpected number of card names: " + count);
        doc.save(File(output + ".indd"));
        doc.exportFile(ExportFormat.INDESIGN_MARKUP, File(output + ".idml"));
        doc.exportFile(ExportFormat.PDF_TYPE, File(output + ".pdf"), false,
            app.pdfExportPresets.itemByName("[PDF/X-4:2008]"));
        return "Updated " + count + " " + category + " card backs.";
    } finally {
        if (doc && doc.isValid) doc.close(SaveOptions.NO);
        app.pdfExportPreferences.pageRange = oldRange;
        app.pdfExportPreferences.exportReaderSpreads = oldSpreads;
        app.scriptPreferences.userInteractionLevel = oldInteraction;
    }
}());
