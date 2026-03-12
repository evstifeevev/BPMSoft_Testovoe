define("EvsAccountContactsDetailV2", [
    "EvsConfigurationConstants",
    "BaseGridDetailV2",
    "css!EvsAccountContactsDetailCss",
], function (consts) {
    return {
        entitySchemaName: "Contact",
        details: /**SCHEMA_DETAILS*/ {} /**SCHEMA_DETAILS*/,
        diff: /**SCHEMA_DIFF*/ [] /**SCHEMA_DIFF*/,
        methods: {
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
    };
});
