const { addonBuilder } = require("stremio-addon-sdk")

// Docs: https://github.com/Stremio/stremio-addon-sdk/blob/master/docs/api/responses/manifest.md
const manifest = {
	"id": "community.cd",
	"version": "0.0.1",
	"catalogs": [],
	"resources": [],
	"types": [],
	"name": "cd mi-primer-addon",
	"description": ""
}
const builder = new addonBuilder(manifest)

module.exports = builder.getInterface()