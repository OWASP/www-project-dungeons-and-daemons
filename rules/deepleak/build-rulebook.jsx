// Run via build-rulebook.ps1 to prepare the wraparound cover and export the booklet.
(function () {
    var folder = File($.fileName).parent;
    var source = File(folder.fsName + "/index.md");
    var frontArt = File(folder.fsName + "/assets/deepleak-rulebook-front.png");
    var backArt = File(folder.fsName + "/assets/deepleak-rulebook-back.png");
    var output = folder.fsName + "/DeepLeak-rulebook";
    var originalInteraction = app.scriptPreferences.userInteractionLevel;
    var originalPdfCrop = app.pdfPlacePreferences.pdfCrop;
    var originalPdfPage = app.pdfPlacePreferences.pageNumber;
    var originalPageRange = app.pdfExportPreferences.pageRange;
    var originalReaderSpreads = app.pdfExportPreferences.exportReaderSpreads;
    var doc, imposed;

    function clean(text) {
        return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/`/g, "");
    }

    function readRules() {
        source.encoding = "UTF-8";
        if (!source.open("r")) throw Error("Cannot read " + source.fsName);
        var lines = source.read().split(/\r\n|\n|\r/);
        source.close();
        var paragraphs = [], ranges = [], textLength = 0;
        for (var i = 0; i < lines.length; i++) {
            var line = lines[i].replace(/^\s+|\s+$/g, "");
            if (!line || line === "---" || line === ">") continue;
            var kind = "body", match;
            if ((match = line.match(/^(#{1,4})\s+(.+)$/))) {
                kind = "h" + match[1].length;
                line = match[2];
            } else if (/^\|/.test(line)) {
                if (/^\|[\s:|-]+\|$/.test(line)) continue;
                var cells = line.split("|");
                var values = [];
                for (var c = 1; c < cells.length - 1; c++)
                    values.push(cells[c].replace(/^\s+|\s+$/g, ""));
                line = values.join(" \u2014 ");
                kind = "table";
            } else if (/^>\s?/.test(line)) {
                line = line.replace(/^>\s?/, "");
                kind = "quote";
            } else if (/^- /.test(line)) {
                line = "\u2022 " + line.substring(2);
                kind = "bullet";
            }
            line = clean(line);
            var parts = line.split("**"), plain = "";
            for (var j = 0; j < parts.length; j++) {
                if (j % 2 && parts[j].length)
                    ranges.push([textLength + plain.length, textLength + plain.length + parts[j].length - 1]);
                plain += parts[j];
            }
            paragraphs.push({ text: plain, kind: kind });
            textLength += plain.length + 1;
        }
        if (!paragraphs.length) throw Error("The rules are empty.");
        return { paragraphs: paragraphs, boldRanges: ranges };
    }

    function addStyle(name, font, size, leading, after, before, keep) {
        return doc.paragraphStyles.add({
            name: name,
            appliedFont: font,
            pointSize: size,
            leading: leading,
            fillColor: doc.swatches.itemByName("Paper"),
            spaceAfter: after,
            spaceBefore: before,
            keepWithNext: keep,
            keepFirstLines: 2,
            keepLastLines: 2,
            hyphenation: false
        });
    }

    function blackPage(page, width, height) {
        page.rectangles.add({
            geometricBounds: [0, 0, height, width],
            fillColor: doc.swatches.itemByName("Black"),
            strokeWeight: 0
        }).sendToBack();
    }

    function makeFolio(page, width, height, number, regular, bold) {
        var white = doc.swatches.itemByName("Paper");
        var header = page.textFrames.add({
            geometricBounds: [20, 34, 33, width - 34],
            contents: "DEEPLEAK  /  RULE BOOK"
        });
        header.textFramePreferences.insetSpacing = 0;
        header.parentStory.texts[0].properties = {
            appliedFont: bold, pointSize: 8, leading: 10, fillColor: white
        };
        var footer = page.textFrames.add({
            geometricBounds: [height - 34, 34, height - 19, width - 34],
            contents: String(number)
        });
        footer.textFramePreferences.insetSpacing = 0;
        footer.parentStory.texts[0].properties = {
            appliedFont: regular, pointSize: 9, leading: 11,
            fillColor: white, justification: Justification.CENTER_ALIGN
        };
        if (header.overflows || footer.overflows) throw Error("Folio overflows on page " + number);
    }

    function cover(page, art, width, height, isFront, impact, regular) {
        var graphic = page.rectangles.add({
            geometricBounds: [0, 0, height, width],
            strokeWeight: 0
        });
        graphic.place(art);
        graphic.fit(FitOptions.FILL_PROPORTIONALLY);
        if (!isFront) return;
        var panel = page.rectangles.add({
            geometricBounds: [40, 22, 188, width - 22],
            fillColor: doc.swatches.itemByName("Black"),
            strokeWeight: 0
        });
        panel.transparencySettings.blendingSettings.opacity = 88;
        var title = page.textFrames.add({
            geometricBounds: [50, 34, 180, width - 34],
            contents: "DeepLeak\r(Last Stand)\rRule Book"
        });
        title.textFramePreferences.insetSpacing = 0;
        title.parentStory.texts[0].properties = {
            appliedFont: impact, pointSize: 48, leading: 51,
            fillColor: doc.swatches.itemByName("Paper")
        };
        title.parentStory.paragraphs[1].properties = { pointSize: 28, leading: 32 };
        title.parentStory.paragraphs[2].properties = {
            appliedFont: regular, pointSize: 14, leading: 19
        };
        if (title.overflows) throw Error("The cover title overflows.");
    }

    try {
        if (!source.exists || !frontArt.exists || !backArt.exists)
            throw Error("Rules or prepared cover artwork are missing.");
        app.scriptPreferences.userInteractionLevel = UserInteractionLevels.NEVER_INTERACT;
        app.pdfExportPreferences.pageRange = PageRange.ALL_PAGES;
        app.pdfExportPreferences.exportReaderSpreads = false;
        var rules = readRules();
        doc = app.documents.add(false);
        doc.documentPreferences.properties = {
            facingPages: false, pageWidth: "148.5mm", pageHeight: "210mm", pagesPerDocument: 1
        };
        doc.viewPreferences.horizontalMeasurementUnits = MeasurementUnits.POINTS;
        doc.viewPreferences.verticalMeasurementUnits = MeasurementUnits.POINTS;
        doc.viewPreferences.rulerOrigin = RulerOrigin.PAGE_ORIGIN;
        doc.textPreferences.smartTextReflow = false;
        doc.metadataPreferences.documentTitle = "DeepLeak (Last Stand) - Rule Book";
        var width = doc.pages[0].bounds[3] - doc.pages[0].bounds[1];
        var height = doc.pages[0].bounds[2] - doc.pages[0].bounds[0];
        var regular = app.fonts.itemByName("Arial\tRegular");
        var bold = app.fonts.itemByName("Arial\tBold");
        var italic = app.fonts.itemByName("Arial\tItalic");
        var impact = app.fonts.itemByName("Impact\tRegular");
        if (!regular.isValid || !bold.isValid || !italic.isValid || !impact.isValid)
            throw Error("Arial and Impact fonts are required.");

        cover(doc.pages[0], frontArt, width, height, true, impact, regular);
        var styles = {
            body: addStyle("Rule body", regular, 10.5, 13.5, 3, 0, 0),
            bullet: addStyle("Rule bullet", regular, 10.5, 13.5, 3, 0, 0),
            quote: addStyle("Narration", italic, 10.5, 13.5, 4, 0, 0),
            table: addStyle("Component", regular, 10, 12.5, 3, 0, 0),
            h1: addStyle("Rule title", bold, 20, 23, 8, 0, 2),
            h2: addStyle("Rule section", bold, 15, 18, 6, 8, 2),
            h3: addStyle("Rule subsection", bold, 12, 15, 4, 6, 2),
            h4: addStyle("Rule subheading", bold, 11, 14, 4, 5, 2)
        };
        styles.bullet.leftIndent = 12;
        styles.bullet.firstLineIndent = -12;
        styles.quote.leftIndent = 12;
        styles.quote.rightIndent = 6;
        styles.quote.keepAllLinesTogether = true;
        styles.table.keepAllLinesTogether = true;

        var page = doc.pages.add(LocationOptions.AT_END);
        blackPage(page, width, height);
        makeFolio(page, width, height, 2, regular, bold);
        var body = page.textFrames.add({
            geometricBounds: [45, 34, height - 45, width - 34]
        });
        body.textFramePreferences.insetSpacing = 0;
        var contents = [];
        for (var p = 0; p < rules.paragraphs.length; p++) contents.push(rules.paragraphs[p].text);
        body.contents = contents.join("\r");
        var story = body.parentStory;
        for (p = 0; p < rules.paragraphs.length; p++)
            story.paragraphs[p].appliedParagraphStyle = styles[rules.paragraphs[p].kind];
        for (var r = 0; r < rules.boldRanges.length; r++)
            story.characters.itemByRange(rules.boldRanges[r][0], rules.boldRanges[r][1]).appliedFont = bold;
        story.recompose();

        while (story.overflows) {
            if (doc.pages.length >= 60) throw Error("Rules do not fit within 60 pages.");
            page = doc.pages.add(LocationOptions.AT_END);
            blackPage(page, width, height);
            makeFolio(page, width, height, doc.pages.length, regular, bold);
            var next = page.textFrames.add({
                geometricBounds: [45, 34, height - 45, width - 34]
            });
            next.textFramePreferences.insetSpacing = 0;
            body.nextTextFrame = next;
            body = next;
            story.recompose();
        }

        while ((doc.pages.length + 1) % 4 !== 0) {
            page = doc.pages.add(LocationOptions.AT_END);
            blackPage(page, width, height);
            makeFolio(page, width, height, doc.pages.length, regular, bold);
            var notes = page.textFrames.add({
                geometricBounds: [45, 34, 72, width - 34], contents: "Notes"
            });
            notes.textFramePreferences.insetSpacing = 0;
            notes.parentStory.texts[0].properties = {
                appliedFont: bold, pointSize: 15, leading: 18,
                fillColor: doc.swatches.itemByName("Paper")
            };
            if (notes.overflows) throw Error("Notes heading overflows.");
        }
        page = doc.pages.add(LocationOptions.AT_END);
        cover(page, backArt, width, height, false, impact, regular);
        var total = doc.pages.length;
        if (total % 4 !== 0 || story.overflows) throw Error("Booklet pagination failed.");
        doc.save(File(output + ".indd"));
        for (var link = doc.links.length - 1; link >= 0; link--) doc.links[link].unlink();
        doc.save();
        doc.exportFile(ExportFormat.INDESIGN_MARKUP, File(output + ".idml"));
        var readerPdf = File(output + "-reading.pdf");
        var preset = app.pdfExportPresets.itemByName("[PDF/X-4:2008]");
        doc.exportFile(ExportFormat.PDF_TYPE, readerPdf, false, preset);

        imposed = app.documents.add(false);
        imposed.documentPreferences.properties = {
            facingPages: false, pageWidth: "297mm", pageHeight: "210mm", pagesPerDocument: 1
        };
        imposed.viewPreferences.horizontalMeasurementUnits = MeasurementUnits.POINTS;
        imposed.viewPreferences.verticalMeasurementUnits = MeasurementUnits.POINTS;
        imposed.viewPreferences.rulerOrigin = RulerOrigin.PAGE_ORIGIN;
        imposed.metadataPreferences.documentTitle = "DeepLeak (Last Stand) - A4 Booklet";
        app.pdfPlacePreferences.pdfCrop = PDFCrop.CROP_MEDIA;
        for (var sheet = 0; sheet < total / 4; sheet++) {
            var order = [[total - 2 * sheet, 1 + 2 * sheet],
                [2 + 2 * sheet, total - 1 - 2 * sheet]];
            for (var side = 0; side < 2; side++) {
                var spread = sheet === 0 && side === 0
                    ? imposed.pages[0] : imposed.pages.add(LocationOptions.AT_END);
                for (var half = 0; half < 2; half++) {
                    var box = spread.rectangles.add({
                        geometricBounds: [0, half * width, height, (half + 1) * width],
                        strokeWeight: 0
                    });
                    app.pdfPlacePreferences.pageNumber = order[side][half];
                    box.place(readerPdf);
                    box.fit(FitOptions.FILL_PROPORTIONALLY);
                }
            }
        }
        var printPdf = File(output + "-A4-booklet.pdf");
        imposed.exportFile(ExportFormat.PDF_TYPE, printPdf, false, preset);
        imposed.close(SaveOptions.NO);
        imposed = null;
        doc.close(SaveOptions.NO);
        doc = null;
        return "A5 pages: " + total + "; A4 print sides: " + (total / 2) +
            "; rules paragraphs: " + rules.paragraphs.length;
    } finally {
        if (imposed && imposed.isValid) imposed.close(SaveOptions.NO);
        if (doc && doc.isValid) doc.close(SaveOptions.NO);
        app.pdfPlacePreferences.pdfCrop = originalPdfCrop;
        app.pdfPlacePreferences.pageNumber = originalPdfPage;
        app.pdfExportPreferences.pageRange = originalPageRange;
        app.pdfExportPreferences.exportReaderSpreads = originalReaderSpreads;
        app.scriptPreferences.userInteractionLevel = originalInteraction;
    }
}());
