/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["ui5monitor/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
