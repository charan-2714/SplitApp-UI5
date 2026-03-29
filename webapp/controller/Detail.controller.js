sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("ns.masterdetail.controller.Detail", {

        onInit: function () {
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.getRoute("Product").attachMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function (oEvent) {
            var sProductID = oEvent.getParameter("arguments").ProductID;

            this.getView().bindElement({
                path: "/Products(" + sProductID + ")"
            });
        },

        listChange: function (oEvent) {
            var oItem = oEvent.getParameter("listItem");
            var sPath = oItem.getBindingContext().getPath();

            var oModel = this.getView().getModel();
            var sCategoryID = oModel.getProperty(sPath + "/CategoryID");

            oItem.setSelected(false);

            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.navTo("Category", {
                categoryId: sCategoryID
            });
        },
        onNavBack: function () {
    var oSplitApp = this.getOwnerComponent().byId("app");
    oSplitApp.showMaster();   // cleaner + stable
}

    });
});