sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/BusyIndicator"
], (Controller,BusyIndicator) => {
    "use strict";

    return Controller.extend("ui5monitor.controller.vMain", {
        onInit() {
            this.getRouter().getRoute("vMain").attachMatched(this._onRouteMatched, this);
        },
        getRouter: function () { return sap.ui.core.UIComponent.getRouterFor(this); },
        _onRouteMatched: async function () {
            console.log("Controller _onRouteMatched");
            //this.f_buscar_correo_electronico();
            this.f_buscar_documentos();
        },
        onAfterRendering: function () {
            console.log('afterrendering llama routematched');
            
            //solo el main, llama en el afterrendering a los maestros
            console.log("onAfterRendering"); 
            
            this.f_buscar_documentos();
        },       
        f_buscar_pfactura :function () {
            this.getRouter().navTo("Vista_Doc_Detail");
        },
        f_buscar_documentosrel :function () {
            this.getRouter().navTo("Vista_Doc_Relat");
        },
        f_buscar_documentoslog :function () {
            this.getRouter().navTo("Vista_Log");
        },       
        f_vis_doc :function () {
             sap.m.URLHelper.redirect("https://rivercon-com-s-a-c---cpea--jrc-smartprovider-ksll57cm-j2e993c5a.cfapps.br10.hana.ondemand.com/index.html", false);
        },          
        f_buscar_documentos: async function () {
        
            var oModel = this.getView().getModel("myParam");
            var v_btp_user = "test";
            var dataRes = "";

            var v_clientes = "test";
            
            /*if (v_cliente == "") {
                MessageToast.show("Ingresar Cliente");
                return;
            }*/
                
            //realizar accion busqueda de Correo Electronico

            try {
                var urlAjax = url_ini + oModel.getProperty("/mandante") + "/sap/bc/zsmgw_smart/CUS/GET_CUST_DATA/" + v_sociedad_login + "/" + v_btp_user + "/0/0/0/0/0/0/0";

                console.log('urlAjax'); console.log(urlAjax);

                if (ind_conecta_json_sap == "1") {
                    BusyIndicator.show(0);
                    var dataRes = await this.f_ajax("GET", urlAjax);
                    BusyIndicator.hide();

                    if (dataRes.ITAB != undefined) {
                        dataRes = dataRes.ITAB;
                    }
                    else {
                        console.log('dataRes'); console.log(dataRes);
                    }
                }
                else {
                    dataRes = [
                            { "ID_DOC":"100001","ESTADO": "X", "VBELN": "M", "ABC1": "1100", "ABC2": "20601471311" ,"ABC3":"2060147131","ABC4":"GRUPO CIMENTA S.A.C","ABC5":"CP02","ABC6":"01","ABC7":"E001-0000086","ABC8":"01","ABC9":"15.09.2025","ABC10":"15.09.2025","ABC11":"26.09.2025","ABC12":"19.09.2025","ABC13":"19.09.2025","ABC14":"C1","ABC14":"5105600481","ABC15":"2025","ABC16":"5100000283","ABC17":"2819.12","ABC18":"507.44","ABC19":"3326.56","ABC20":"PEN","ABC21":"LADRILLO ARTESANAL 21 X 12 X 6 CM"},
                            { "ID_DOC":"100001","ESTADO": "X", "VBELN": "M", "ABC1": "1100", "ABC2": "20601471311" ,"ABC3":"2060147131","ABC4":"GRUPO CIMENTA S.A.C","ABC5":"CP02","ABC6":"01","ABC7":"E001-0000086","ABC8":"01","ABC9":"15.09.2025","ABC10":"15.09.2025","ABC11":"26.09.2025","ABC12":"19.09.2025","ABC13":"19.09.2025","ABC14":"C1","ABC14":"5105600481","ABC15":"2025","ABC16":"5100000283","ABC17":"2819.12","ABC18":"507.44","ABC19":"3326.56","ABC20":"PEN","ABC21":"LADRILLO ARTESANAL 21 X 12 X 6 CM"}
                    ],
                    datadocdet = [
                            { "ID_DOC":"100001","POS_DOC": "1", "DESC_ITEM": "LADRILLO CONCRETO 12 CM X 40 CM X 20 CM", "CANTIDAD": "1048", "UND_MED": "NIU" ,"PU_ITEM":"2.69","INCTAXCANT":"3.17","INCTAX":"3326.56"},
                            { "ID_DOC":"100002","POS_DOC": "1", "DESC_ITEM": "BATERIA 17T114 N2 S09M", "CANTIDAD": "4", "UND_MED": "NIU" ,"PU_ITEM":"357.59","INCTAXCANT":"421.95","INCTAX":"1687.82"}
                    ]
                }

                if (dataRes != undefined && dataRes[0] != undefined && dataRes[0].type != undefined && dataRes[0].type == "E") {
                    console.log('dataRes1'); console.log(dataRes);
                    //if(dataRes[0].MESSAGE == undefined){ MessageToast.show("Error en la respuesta al servidor, póngase en contacto con el proveedor"); }
                    //else { MessageToast.show("Error en la respuesta al servidor, póngase en contacto con el proveedor (" + dataRes[0].MESSAGE + ")");  }
                    //return;
                }
                else {
                    console.log('urlAjax1'); console.log(urlAjax);
                    console.log('dataRes11'); console.log(dataRes);
                    oModel.setProperty("/buscar_documentos", dataRes);
                }

            } catch (error) {
                dataRes = [
                            { "ID_DOC":"100001","ESTADO": "X", "VBELN": "M", "ABC1": "1100", "ABC2": "20601471311" ,"ABC3":"2060147131","ABC4":"GRUPO CIMENTA S.A.C","ABC5":"CP02","ABC6":"01","ABC7":"E001-0000086","ABC8":"01","ABC9":"15.09.2025","ABC10":"15.09.2025","ABC11":"26.09.2025","ABC12":"19.09.2025","ABC13":"19.09.2025","ABC15":"C1","ABC16":"5105600481","ABC17":"2025","ABC18":"5100000283","ABC19":"2819.12","ABC20":"507.44","ABC21":"3326.56","ABC22":"PEN","ABC23":"LADRILLO ARTESANAL 21 X 12 X 6 CM"},
                            { "ID_DOC":"100001","ESTADO": "X", "VBELN": "M", "ABC1": "1100", "ABC2": "20601471311" ,"ABC3":"2060147131","ABC4":"GRUPO CIMENTA S.A.C","ABC5":"CP02","ABC6":"01","ABC7":"E001-0000086","ABC8":"01","ABC9":"15.09.2025","ABC10":"15.09.2025","ABC11":"26.09.2025","ABC12":"19.09.2025","ABC13":"19.09.2025","ABC15":"C1","ABC16":"5105600481","ABC17":"2025","ABC18":"5100000283","ABC19":"2819.12","ABC20":"507.44","ABC21":"3326.56","ABC22":"PEN","ABC23":"LADRILLO ARTESANAL 21 X 12 X 6 CM"}
                
                ],
                datadocdet = [
                            { "ID_DOC":"100001","POS_DOC": "1", "DESC_ITEM": "LADRILLO CONCRETO 12 CM X 40 CM X 20 CM", "CANTIDAD": "1048", "UND_MED": "NIU" ,"PU_ITEM":"2.69","INCTAXCANT":"3.17","INCTAX":"3326.56"},
                            { "ID_DOC":"100002","POS_DOC": "1", "DESC_ITEM": "BATERIA 17T114 N2 S09M", "CANTIDAD": "4", "UND_MED": "NIU" ,"PU_ITEM":"357.59","INCTAXCANT":"421.95","INCTAX":"1687.82"}
                ],
                datadocrel = [
                            { "ID_DOC":"100001","OC_ING": "410000267", "OC_ING_POS": "10", "FEC_ING": "19.09.2025", "REF_ING": "09-T001-00012345" ,"HES":"5000000908","DOC_ING":"5000000908","POS_ING":"3326.56","DESC_ITEM":"3326.56"},
                            { "ID_DOC":"100002","OC_ING": "410000299", "OC_ING_POS": "10", "FEC_ING": "28.10.2025", "REF_ING": "T033-00012528" ,"HES":"5000001003","DOC_ING":"5000000908","POS_ING":"1687.82","DESC_ITEM":"3326.56"}
                ]
                oModel.setProperty("/buscar_documentos", dataRes);
                BusyIndicator.hide();
                console.error({ urlAjax, error });
                //if(error == undefined){ MessageToast.show("Error en la consulta al servidor, póngase en contacto con el proveedor"); }
                //else { MessageToast.show("Error en la consulta al servidor, póngase en contacto con el proveedor (" + error.descripcion + ")"); }
                return;
            }
            
        },

        //FUNCIONES GENERALES  f_AjaxPost: f_AjaxGet:
        f_ajax: function (metodo, url, dataForm = undefined) {
            var credentials = btoa(`${usuario}:${password}`);
            return new Promise((resolve, reject) => {
                var ajaxConfig = {
                    type: metodo,
                    url: url,
                    headers: {
                        "Authorization": `Basic ${credentials}`,
                        "X-Requested-With": "XMLHttpRequest",
                        "Content-Type": "application/json"
                    },
                    success: function (result) {
                        resolve(result);
                    },
                    error: function (error) {
                        var str_error = '';
                        console.log('error_rev'); console.log(error);
                        if (error.responseJSON != undefined && error.responseJSON.ITAB != undefined) {
                            for (var i = 0; i < error.responseJSON.ITAB.length; i++) {
                                if (str_error == '') {
                                    str_error = error.responseJSON.ITAB[i].MESSAGE;
                                } else {
                                    str_error = str_error + "; " + error.responseJSON.ITAB[i].MESSAGE;
                                }
                            }
                        } else {
                            if (error.statusText != undefined) { str_error = "Ocurrió un error (" + error.statusText + ")"; }
                            else { str_error = "Ocurrió un error" }
                        }
                        var errorObj = { cod: 'Error', descripcion: str_error };
                        reject(errorObj);
                    }
                };

                if (metodo === 'POST') {
                    ajaxConfig.type = 'POST';
                    ajaxConfig.data = dataForm ? JSON.stringify(dataForm) : undefined;
                }

                $.ajax(ajaxConfig);
            });
        },        
        f_arrow_right:function (oEvent) {
        
            console.log('oEvent', oEvent);
            var oModel = this.getView().getModel("myParam"); 
            var sModelPath = oEvent.getSource().getBindingContext("myParam").getPath();

            var v_razon_social = this.getView().byId("table_buscar_documentos").getModel("myParam").getProperty(sModelPath + "/RAZON_SOCIAL");
            oModel.setProperty("/razon_social_seleccionada", v_razon_social);
            
            this.byId("txt_clientes").setValue(v_razon_social);

            this.byId("icontab_correo").setSelectedKey("ENVIO");

            this.f_buscar_documentos();

                
        },        
    });
});