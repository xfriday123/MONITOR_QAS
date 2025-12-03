sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("ui5monitor.controller.Vista_Doc_Relat", {
        onInit: function () {
            this.getRouter().getRoute("Vista_Doc_Relat").attachMatched(this._onRouteMatched, this);
        },
        getRouter: function () {
            return sap.ui.core.UIComponent.getRouterFor(this);
        },
        pressVolver: function () {
            this.getRouter().navTo("vMain");
        },
      
  });
});