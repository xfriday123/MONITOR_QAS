sap.ui.define([
    "sap/ui/core/UIComponent",
    "ui5monitor/model/models"
], (UIComponent, models) => {
    "use strict";

    return UIComponent.extend("ui5monitor.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();

            this.setModel(models.createDeviceModel(), "device");
            sap.ui.getCore().getConfiguration().setLanguage("ES");
            
             var oData = {
                  "buscar_documentos": [
                    { "ESTADO": "X", "VBELN": "S", "ABC1": "", "ABC2": "0" },
                  ],
                  "listEstado": [
                    { "codigo": "T", "descripcion": "Todos" },
                    { "codigo": "M", "descripcion": "Materiales" },
                    { "codigo": "S", "descripcion": "Servicios" },
                    { "codigo": "O", "descripcion": "Facturas financieras" },
                  ]                  
             }
            var oModel = new sap.ui.model.json.JSONModel(oData);
            this.setModel(oModel);
            this.setModel(oModel, "myParam");              
        }
    });
});