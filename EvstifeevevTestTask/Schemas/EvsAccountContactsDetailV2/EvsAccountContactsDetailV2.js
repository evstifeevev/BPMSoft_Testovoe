define("EvsAccountContactsDetailV2", [
    "EvsConfigurationConstants",
    "BaseGridDetailV2",
    "css!EvsAccountContactsDetailCss",
], function (consts) {
    return {
        entitySchemaName: "Contact",
        attributes: {
    // Stores the state of our custom filter
    "IsActiveFilterApplied": {
        "dataValueType": BPMSoft.DataValueType.BOOLEAN,
        "value": false
    }
		},
        details: /**SCHEMA_DETAILS*/ {} /**SCHEMA_DETAILS*/,
        methods: {
            init: function () {
                this.callParent(arguments);
            },
    // Action called when button is clicked
    toggleActiveFilter: function() {
        var currentState = this.get("IsActiveFilterApplied");
        this.set("IsActiveFilterApplied", !currentState);
        
        // Force the detail to reload its data with the new filter
        this.reloadGridData();
    },

    // Override getFilters to apply the condition if the button is "pressed"
    getFilters: function() {
        var filters = this.callParent(arguments);
        
        if (this.get("IsActiveFilterApplied")) {
            filters.add("ActiveRecordsFilter", BPMSoft.createColumnFilterWithParameter(
                BPMSoft.ComparisonType.EQUAL,
                "Gender", // Example column path
                consts.Gender.MALE
            ));
        }
        return filters;
    },
			
			
            prepareResponseCollectionItem: function (item) {
                this.callParent(arguments);
                this.decorateItem(item);
            },

            decorateItem: function (item) {
                const gender = item.getLookupValue("Gender");
                if (Ext.isEmpty(gender)) {
                    item.customStyle = null;
                    return;
                }

                switch (gender) {
                    case consts.Gender.MALE:
                        item.customStyle = {
                            color: "white",
                            background: "blue",
                        };
                        break;
                    case consts.Gender.FEMALE:
                        item.customStyle = {
                            color: "white",
                            background: "red",
                        };
                        break;
                    default:
                        item.customStyle = null;
                }
            },
        },
        diff: /**SCHEMA_DIFF*/ [	
    {
        "operation": "insert",
        "name": "QuickFilterContainer",
        "parentName": "Detail",
        "propertyName": "tools", // Adds it to the top-right header area
        "values": {
            "itemType": BPMSoft.ViewItemType.CONTAINER,
            "items": []
        }
    },
    {
        "operation": "insert",
        "parentName": "QuickFilterContainer",
        "propertyName": "items",
        "name": "ShowActiveOnlyButton",
        "values": {
            "itemType": BPMSoft.ViewItemType.BUTTON,
            "caption": "Active Only",
            "click": {"bindTo": "toggleActiveFilter"},
            "style": BPMSoft.controls.ButtonEnums.style.DEFAULT,
            "pressed": {"bindTo": "IsActiveFilterApplied"}
        }
    }
		] /**SCHEMA_DIFF*/,
    };
});
