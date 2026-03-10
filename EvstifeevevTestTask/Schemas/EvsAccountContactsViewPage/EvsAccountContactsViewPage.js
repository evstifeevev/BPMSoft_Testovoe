 define("EvsAccountContactsViewPage", ["css!EvsAccountContactsViewPageCss"], function() {
    return {
        entitySchemaName: "", // Не привязываем к конкретному объекту
        attributes: {
            /**
             * Идентификатор контрагента, переданный из модального окна.
             */
            AccountId: {
                dataValueType: BPMSoft.DataValueType.GUID,
                value: null
            }
        },
        methods: {
            /**
             * Инициализация страницы.
             * @override
             */
            init: function(callback, scope) {
                // Получаем параметры, переданные через модуль-загрузчик
                var params = this.parameters || {};
                if (params.accountId) {
                    this.set("AccountId", params.accountId);
                }
                
                this.callParent([function() {
                    // Вызываем родительский init, затем наш callback
                    Ext.callback(callback, scope);
                }, this]);
            },

            /**
             * Закрыть модальное окно.
             * Этот метод будет вызван из кнопки закрытия.
             */
            closeModal: function() {
                // Импортируем ModalBox внутри метода, чтобы не создавать зависимость в define
                require(["ModalBox"], function(ModalBox) {
                    ModalBox.close();
                });
            }
        },
        diff: [
            // ----- Основной контейнер страницы -----
            {
                "operation": "insert",
                "name": "MainContainer",
                "values": {
                    "itemType": BPMSoft.ViewItemType.CONTAINER,
                    "items": [],
                    "classes": {
                        "wrapClassName": ["main-container"]
                    }
                }
            },
            
            // ----- Заголовок -----
            {
                "operation": "insert",
                "parentName": "MainContainer",
                "propertyName": "items",
                "name": "HeaderLabel",
                "values": {
                    "itemType": BPMSoft.ViewItemType.LABEL,
                    "caption": "Контакты контрагента",
                    "labelClass": ["header-label"]
                }
            },
            
            // ----- Деталь контактов -----
            {
                "operation": "insert",
                "parentName": "MainContainer",
                "propertyName": "items",
                "name": "ContactsDetail",
                "values": {
                    "itemType": BPMSoft.ViewItemType.DETAIL,
                    "schemaName": "ContactDetailV2",        // Стандартная деталь контактов
                    "entitySchemaName": "Contact",
                    "caption": "Связанные контакты",
                    // Настройка фильтра: связываем поле AccountId нашей страницы с полем Account в детали
                    "filter": {
                        "detailFilter": {
                            "masterColumn": "AccountId",
                            "detailColumn": "Account"
                        }
                    },
                    // Зависимость: при изменении AccountId обновляем деталь
                    "dependencies": [
                        {
                            "columns": ["AccountId"],
                            "methodName": "onMasterEntityChanged"
                        }
                    ]
                }
            },
            
            // ----- Кнопка закрытия -----
            {
                "operation": "insert",
                "parentName": "MainContainer",
                "propertyName": "items",
                "name": "CloseButton",
                "values": {
                    "itemType": BPMSoft.ViewItemType.BUTTON,
                    "click": { "bindTo": "closeModal" },
                    "caption": "Закрыть",
                    "style": BPMSoft.controls.ButtonEnums.style.DEFAULT,
                    "classes": {
                        "wrapperClass": ["close-button"]
                    }
                }
            }
        ]
    };
});