// Run through build-role-option-cards.ps1 in Adobe InDesign.
(function () {
    var folder = File($.fileName).parent;
    var root = Folder(folder.fsName + "/../..");
    var template = File(root.fsName + "/static/images/characters/deepleak/A4.idml");
    var art = File($.global.deepLeakSmallCardArt);
    var frontArt = File($.global.deepLeakSmallCardFrontArt);
    var joeArt = File($.global.deepLeakSmallCardJoeArt);
    var cyborgArt = File($.global.deepLeakSmallCardCyborgArt);
    var dogArt = File($.global.deepLeakSmallCardDogArt);
    var friendlyDogArt = File($.global.deepLeakSmallCardFriendlyDogArt);
    var downloads = Folder(root.fsName + "/static/downloads/deepleak");
    var oldInteraction = app.scriptPreferences.userInteractionLevel;
    var oldRange = app.pdfExportPreferences.pageRange;
    var oldSpreads = app.pdfExportPreferences.exportReaderSpreads;
    var doc;

    var roles = [
        { title: "Cyborg", art: cyborgArt },
        { title: "Cyborg", art: cyborgArt },
        { title: "Cyborg", art: cyborgArt },
        { title: "Resistance" },
        { title: "Resistance" },
        { title: "Resistance" },
        { title: "Resistance" },
        { title: "Joe Gonnor", art: joeArt }
    ];

    function frame(page, bounds, contents, font, size, leading, color, alignment) {
        var result = page.textFrames.add({ geometricBounds: bounds, contents: contents });
        result.textFramePreferences.insetSpacing = 0;
        result.parentStory.texts[0].properties = {
            appliedFont: font, pointSize: size, leading: leading, fillColor: color,
            justification: alignment === undefined ? Justification.CENTER_ALIGN : alignment
        };
        result.parentStory.paragraphs.everyItem().hyphenation = false;
        if (result.overflows) throw Error("Text overflows: " + contents);
        return result;
    }

    function build(name, category, pages, columns) {
        doc = app.open(template, false);
        doc.metadataPreferences.documentTitle = name;
        doc.viewPreferences.horizontalMeasurementUnits = MeasurementUnits.POINTS;
        doc.viewPreferences.verticalMeasurementUnits = MeasurementUnits.POINTS;
        doc.viewPreferences.rulerOrigin = RulerOrigin.PAGE_ORIGIN;
        doc.documentPreferences.facingPages = false;
        if (doc.pages.length !== 2) throw Error("Expected two template pages.");
        for (var p = 0; p < doc.pages.length; p++) {
            doc.pages[p].appliedMaster = NothingEnum.NOTHING;
            while (doc.pages[p].pageItems.length) doc.pages[p].pageItems[0].remove();
        }
        for (var m = 0; m < doc.masterSpreads.length; m++)
            while (doc.masterSpreads[m].pageItems.length) doc.masterSpreads[m].pageItems[0].remove();

        var width = doc.pages[0].bounds[3] - doc.pages[0].bounds[1];
        var height = doc.pages[0].bounds[2] - doc.pages[0].bounds[0];
        if (Math.abs(width - 595.2756) > 0.2 || Math.abs(height - 841.8898) > 0.2)
            throw Error("Template must be A4 portrait.");
        var cardWidth = width / columns, cardHeight = height / 4, margin = 21;
        var roleCard = category === "SECRET ROLE";
        var black = doc.swatches.itemByName("Black"), white = doc.swatches.itemByName("Paper");
        var bold = app.fonts.itemByName("Arial\tNarrow Bold");
        if (!bold.isValid) throw Error("Arial Narrow Bold is required.");
        var master = doc.masterSpreads.add();
        var masterPage = master.pages[0];
        for (var slot = 0; slot < columns * 4; slot++) {
            var top = Math.floor(slot / columns) * cardHeight, left = (slot % columns) * cardWidth;
            var background = masterPage.rectangles.add({
                geometricBounds: [top, left, top + cardHeight, left + cardWidth], strokeWeight: 0
            });
            var image = background.place(art)[0];
            background.fit(FitOptions.PROPORTIONALLY);
            image.rotationAngle = 90;
            background.fit(FitOptions.FILL_PROPORTIONALLY);
            background.fit(FitOptions.CENTER_CONTENT);
            if (roleCard) {
                masterPage.rectangles.add({
                    geometricBounds: [top + 18, left + cardWidth - 53,
                        top + cardHeight - 18, left + cardWidth - 21],
                    fillColor: black, strokeWeight: 0
                });
                var backTitle = frame(masterPage, [top + 23, left + 23, top + 55,
                    left + 23 + cardHeight - 46], category, bold, 16, 19, white);
                backTitle.textFramePreferences.verticalJustification = VerticalJustification.CENTER_ALIGN;
                backTitle.rotationAngle = 90;
                var backBounds = backTitle.geometricBounds;
                backTitle.move(undefined, [left + cardWidth - 53 - backBounds[1],
                    top + 23 - backBounds[0]]);
            } else {
                masterPage.rectangles.add({
                    geometricBounds: [top + 21, left + 18, top + 53, left + cardWidth - 18],
                    fillColor: black, strokeWeight: 0
                });
                frame(masterPage, [top + 25, left + 23, top + 50, left + cardWidth - 23],
                    category, bold, 16, 19, white);
            }
        }

        for (p = 0; p < pages.length; p++) {
            var back = p === 0 ? doc.pages[0] : doc.pages.add(LocationOptions.AT_END);
            var front = p === 0 ? doc.pages[1] : doc.pages.add(LocationOptions.AT_END);
            back.appliedMaster = master;
            front.appliedMaster = NothingEnum.NOTHING;
            front.rectangles.add({ geometricBounds: [0, 0, height, width], fillColor: black, strokeWeight: 0 });
            if (pages[p].length !== columns * 4) throw Error("Unexpected number of cards per sheet.");
            for (slot = 0; slot < columns * 4; slot++) {
                top = Math.floor(slot / columns) * cardHeight;
                left = (slot % columns) * cardWidth;
                var card = pages[p][slot];
                var illustration = front.rectangles.add({
                    geometricBounds: [top, left, top + cardHeight, left + cardWidth], strokeWeight: 0
                });
                var illustrationImage = illustration.place(card.art || frontArt)[0];
                if (roleCard) {
                    illustration.fit(FitOptions.PROPORTIONALLY);
                    illustrationImage.rotationAngle = 90;
                }
                illustration.fit(FitOptions.FILL_PROPORTIONALLY);
                illustration.fit(FitOptions.CENTER_CONTENT);
                if (roleCard) {
                    front.rectangles.add({
                        geometricBounds: [top + margin, left + cardWidth - 60,
                            top + cardHeight - margin, left + cardWidth - margin],
                        fillColor: black, strokeWeight: 0
                    });
                    var titleFrame = frame(front, [top + margin, left + margin, top + margin + 39,
                        left + margin + cardHeight - 2 * margin], card.title, bold, 23, 26, white);
                    titleFrame.textFramePreferences.verticalJustification = VerticalJustification.CENTER_ALIGN;
                    titleFrame.rotationAngle = 90;
                    var titleBounds = titleFrame.geometricBounds;
                    titleFrame.move(undefined, [left + cardWidth - 60 - titleBounds[1],
                        top + margin - titleBounds[0]]);
                } else {
                    front.rectangles.add({
                        geometricBounds: [top + cardHeight - 60, left + margin,
                            top + cardHeight - margin, left + cardWidth - margin],
                        fillColor: black, strokeWeight: 0
                    });
                    var optionTitle = frame(front, [top + cardHeight - 60, left + margin,
                        top + cardHeight - margin, left + cardWidth - margin],
                        card.title, bold, 19, 22, white);
                    optionTitle.textFramePreferences.verticalJustification = VerticalJustification.CENTER_ALIGN;
                }
            }
        }
        for (var l = doc.links.length - 1; l >= 0; l--)
            if (doc.links[l].status !== LinkStatus.LINK_EMBEDDED) doc.links[l].unlink();
        for (l = 0; l < doc.links.length; l++)
            if (doc.links[l].status !== LinkStatus.LINK_EMBEDDED)
                throw Error("Could not embed " + doc.links[l].name);
        for (var s = 0; s < doc.stories.length; s++)
            if (doc.stories[s].overflows) throw Error("Text overflows in " + name);
        var idml = File(downloads.fsName + "/" + name + ".idml");
        var pdf = File(downloads.fsName + "/" + name + ".pdf");
        if (idml.exists && !idml.remove()) throw Error("Cannot replace " + idml.fsName);
        if (pdf.exists && !pdf.remove()) throw Error("Cannot replace " + pdf.fsName);
        doc.exportFile(ExportFormat.INDESIGN_MARKUP, idml);
        doc.exportFile(ExportFormat.PDF_TYPE, pdf, false,
            app.pdfExportPresets.itemByName("[PDF/X-4:2008]"));
        doc.close(SaveOptions.NO);
        doc = null;
    }

    try {
        if (!template.exists || !art.exists || !frontArt.exists || !joeArt.exists || !cyborgArt.exists || !dogArt.exists || !friendlyDogArt.exists || !downloads.exists)
            throw Error("Template, artwork, or downloads folder is missing.");
        app.scriptPreferences.userInteractionLevel = UserInteractionLevels.NEVER_INTERACT;
        app.pdfExportPreferences.pageRange = PageRange.ALL_PAGES;
        app.pdfExportPreferences.exportReaderSpreads = false;
        build("DeepLeak-base-role-cards", "SECRET ROLE", [roles], 2);
        var options = [];
        for (var i = 0; i < 8; i++) {
            options.push({ title: "Sabotage", art: dogArt });
        }
        for (i = 0; i < 8; i++) {
            options.push({ title: "No Incident", art: friendlyDogArt });
        }
        build("DeepLeak-option-cards", "OPTION CARD", [options], 4);
        return "Created eight base role cards and sixteen option cards.";
    } finally {
        if (doc && doc.isValid) doc.close(SaveOptions.NO);
        app.pdfExportPreferences.pageRange = oldRange;
        app.pdfExportPreferences.exportReaderSpreads = oldSpreads;
        app.scriptPreferences.userInteractionLevel = oldInteraction;
    }
}());
