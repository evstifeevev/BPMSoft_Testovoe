define("EvsAccountContactsDetailPage", [], function () {
    return {
        // Не привязываем к конкретному объекту
        entitySchemaName: "",
        attributes: {
            /**
             * Идентификатор контрагента, который придет из модуля.
             */
            AccountId: {
                dataValueType: BPMSoft.DataValueType.GUID,
                value: null,
            },
        },
        details: {
            EvsAccountContactsDetailV2: {
                schemaName: "EvsAccountContactsDetailV2", // Стандартная деталь
                // "schemaName": "EvsAccountContactsDetailV2",       // Стандартная деталь
                entitySchemaName: "Contact",
                caption: "Контакты контрагента",
                // Настройка связи с мастер-записью
                filter: {
                    masterColumn: "AccountId", // Поле на этой странице
                    detailColumn: "Account", // Поле в объекте Contact
                }
                /*dependencies: [
                    {
                        columns: ["AccountId"],
                        methodName: "onMasterEntityChanged",
                    },
                ],*/
                /*"schemaName": "EvsAccountContactsDetailV2",
				"entitySchemaName": "Contact",
				"filter": {
					"masterColumn": "EvsAccount"
					"detailColumn": "Account",
				}*/
            },
        },
        methods: {
            init: function (callback, scope) {
                // Получаем параметры, переданные из модуля-загрузчика
                const params = scope.parameters;
                if (params && params.accountId) {
                    this.set("AccountId", params.accountId);
                }
                this.callParent([
                    function () {
                        Ext.callback(callback, scope);
                    },
                    this,
                ]);
            },

            /**
             * Generates default values.
             * @protected
             * @return {Object[]} List of default values.
             */
            getDefaultValues: function () {
                /*var cardInfo = this.sandbox.publish("getCardInfo", null, [this.sandbox.id]);
				var historyState = this.sandbox.publish("GetHistoryState");
				var state = historyState && historyState.state;
				cardInfo = cardInfo || state || {};
				var defaultValues = this.processDefaultValues(cardInfo.valuePairs);
				if (cardInfo.typeColumnName && cardInfo.typeUId) {
					defaultValues.push({
						name: cardInfo.typeColumnName,
						value: cardInfo.typeUId
					});
				}
				this.set("DefaultValues", this.BPMSoft.deepClone(defaultValues));
				return defaultValues;*/
                return [];
            },
        },
        diff: [
            // Основной контейнер страницы
            {
                operation: "insert",
                name: "MainContainer",
                values: {
                    itemType: BPMSoft.ViewItemType.CONTAINER,
                    items: [],
                },
            },
            // --- ДЕТАЛЬ КОНТАКТОВ ---
            {
                operation: "insert",
                parentName: "MainContainer",
                propertyName: "items",
                name: "EvsAccountContactsDetailV2",
                values: {
                    itemType: BPMSoft.ViewItemType.DETAIL,
                },
            },
        ],
    };
});
