export default {
    match: ["windows96.net"],
    use: {
        "parse-manifest": {
            type: "key",
            manifest: "https://windows96.net/rofs.json"
        }
    },
}