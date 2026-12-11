// Run in Adobe InDesign to reuse the shared card layout.
(function () {
    var folder = File($.fileName).parent;
    var builder = File(folder.fsName + "/../../../cheatsheets/deepleak/build-cards.jsx");
    if (!builder.exists) throw Error("Shared card builder is missing: " + builder.fsName);
    var previous = $.global.deepLeakCardOptions;
    try {
        $.global.deepLeakCardOptions = {
            type: "system",
            sourceFolder: folder.fsName,
            outputPath: folder.fsName + "/DeepLeak-system-description-cards"
        };
        return $.evalFile(builder);
    } finally {
        $.global.deepLeakCardOptions = previous;
    }
}());
