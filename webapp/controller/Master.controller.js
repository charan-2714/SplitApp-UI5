sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("ns.masterdetail.controller.Master", {

        initialUpdateRequired: true,

        onInit: function () {
            var oModel = this.getOwnerComponent().getModel();
            console.log("MODEL:", oModel);
        },


        selectList: function (oEvent) {
            var sPath = oEvent.getParameter("listItem").getBindingContext().getPath();

            // Extract ID from /Products(1)
            var sProductID = sPath.split("(")[1].split(")")[0];

            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.navTo("Product", {
                ProductID: sProductID,
                // layout: "TwoColumnsMidExpanded"
            });
        },

        // ✅ Search functionality
        onSearch: function (oEvent) {
            var sValue = oEvent.getParameter("newValue");

            var oFilter = new Filter("ProductName", FilterOperator.Contains, sValue);
            var oList = this.getView().byId("idMasterlist");

            oList.getBinding("items").filter([oFilter]);
        },

        // intupd: function (oEvent) {
        //     if (this.initialUpdateRequired) {
        //         this.initialUpdateRequired = false;

        //         var oList = oEvent.getSource();
        //         var aItems = oList.getItems();

        //         if (aItems.length > 0) {
        //             var oFirstItem = aItems[0];

        //             // ✅ Check binding context exists
        //             var oContext = oFirstItem.getBindingContext();

        //             if (oContext) {
        //                 oList.setSelectedItem(oFirstItem);

        //                 var sPath = oContext.getPath();
        //                 var sProductID = sPath.split("(")[1].split(")")[0];

        //                 var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        //                 oRouter.navTo("Product", {
        //                     ProductID: sProductID
        //                 });
        //             }
        //         }
        //     }
        // }

    });
});