 /* Модель представления страницы модального окна с подключенным модулем "ModalBox" 
и модулем "EvsAccountContactModalPageCss", содержащим классы стилей. */
define("EvsAccountContactModalPage", ["ModalBox"], function(ModalBox) {
	return {
		details: {
			AccountContactsDetail: {
				schemaName: "EvsAccountContactsDetailV2",
				filter: {
					masterColumn: "AccountId",
					detailColumn: "Account"
				}
			},
    /*"EvsAccountContactsDetailV2": {
        "schemaName": "EvsAccountContactsDetailV2",
                    "entitySchemaName": "Contact",
                    "caption": "Связанные контакты", // Заголовок детали
        "filter": {
            "masterColumn": "AccountId",
            "detailColumn": "Account"
        },
                    "dependencies": [
                        {
                            "columns": ["AccountId"], // Следим за изменением AccountId на странице
                            "methodName": "onMasterEntityChanged" // Метод, который обновит деталь
                        }
                    ],
    }*/
},
        attributes: {
            /**
             * Идентификатор контрагента, переданный при открытии.
             */
            AccountId: {
                dataValueType: BPMSoft.DataValueType.GUID,
                value: null
            },
            /**
             * Коллекция контактов для отображения в гриде.
             */
            ContactsCollection: {
                dataValueType: BPMSoft.DataValueType.COLLECTION,
                value: null
            }
        },
		methods: {
            /**
             * Инициализация страницы.
             * @override
             */
            init: function(callback, scope) {
                const params = scope.parameters || {};
                if (params.accountId) {
                    this.set("AccountId", params.accountId);
                }
                //this.callParent(arguments);
    			Ext.callback(callback, scope);
                //this.loadContacts(callback, scope);
            },
			onMasterEntityChanged: function() {
				
			},

            /**
             * Загрузка связанных контактов через ESQ.
             */
            loadContacts: function(callback, scope) {
                const accountId = this.get("AccountId");
                if (!accountId) {
                    this.set("ContactsCollection", Ext.create("BPMSoft.BaseViewModelCollection"));
                    Ext.callback(callback, scope);
                    return;
                }

                const esq = Ext.create("BPMSoft.EntitySchemaQuery", {
                    rootSchemaName: "Contact"
                });
                esq.addColumn("Id", "Id");
                esq.addColumn("Name", "Name");
                esq.addColumn("Gender", "Gender"); 

                const filter = BPMSoft.createColumnFilterWithParameter(
                    BPMSoft.ComparisonType.EQUAL,
                    "Account",
                    accountId
                );
                esq.filters.add("AccountFilter", filter);

                esq.getEntityCollection(function(result) {
                    if (result.success) {
                        var collection = Ext.create("BPMSoft.BaseViewModelCollection");
                        BPMSoft.each(result.collection, function(item) {
                            var model = Ext.create("BPMSoft.BaseViewModel", {
                                values: item.values
                            });
                            collection.add(item.values.Id, model);
                        });
                        this.set("ContactsCollection", collection);
                    } else {
                        this.showInformationDialog(result.errorInfo.message);
                    }
                    Ext.callback(callback, scope);
                }, this);
            },
			/** Метод-обработчик нажатия на кнопку "Закрыть". */
			onCloseButtonClick: function() {
				ModalBox.close();
			}
		},
		diff: [
			// Контейнер заголовка.
			{
				"operation": "insert",
				"name": "HeaderContainer",
				"index": 0,
				"values": {
					"itemType": BPMSoft.ViewItemType.CONTAINER,
					"wrapClass": ["header", "modal-box-page-header-container"],
					"items": []
				}
			},
			// Контейнер лейбла заголовка.
			{
				"operation": "insert",
				"parentName": "HeaderContainer",
				"propertyName": "items",
				"name": "HeaderCaptionContainer",
				"values": {
					"itemType": BPMSoft.ViewItemType.CONTAINER,
					"wrapClass": ["header-name-container"],
					"items": []
				}
			},
			// Лэйбл заголовка.
			{
				"operation": "insert",
				"parentName": "HeaderCaptionContainer",
				"propertyName": "items",
				"name": "HeaderCaption",
				"values": {
					"itemType": BPMSoft.ViewItemType.LABEL,
					"caption": {"bindTo": "Resources.Strings.EvsHeaderCaption"},
				}
			},
			// Обертка контейнера контента.
			{
				"operation": "insert",
				"index": 1,
				"name": "CardContentWrapper",
				"values": {
					"itemType": BPMSoft.ViewItemType.CONTAINER,
					"wrapClass": ["modal-box-card-content-wrap"],
					"items": []
				}
			},
			// Контейнер контента.
			{
				"operation": "insert",
				"parentName": "CardContentWrapper",
				"propertyName": "items",
				"name": "CardContentContainer",
				"values": {
					"itemType": BPMSoft.ViewItemType.CONTAINER,
					/* Использование кастомного класса-обертки стилей 
					из модуля "EvsAccountContactModalPageCss" стилей для содержимого контейнера контента. */
					"wrapClass": ["modal-box-page-content-container"],
					"items": []
				}
			},
					/*{
						"operation": "insert",
						"parentName": "CardContentContainer",
						"propertyName": "items",
						"name": "AccountContacts",
						"values": {
							"itemType": BPMSoft.ViewItemType.DETAIL
						}
					},*/
            // ----- ДЕТАЛЬ СО СВЯЗАННЫМИ КОНТАКТАМИ -----
            {
                "operation": "insert",
                "parentName": "CardContentContainer", // Вставляем в контейнер контента
                "propertyName": "items",
                "name": "EvsAccountContactsDetailV2", // Уникальное имя для нашей детали
                "values": {
                    "itemType": BPMSoft.ViewItemType.DETAIL, // Важно! Указываем тип ДЕТАЛЬ
                },
				"index": 0
            },
            // ----- Грид со связанными контактами -----
           /* {
                "operation": "insert",
                "parentName": "CardContentContainer",
                "propertyName": "items",
                "name": "ContactsGrid",
                "values": {
                    "itemType": BPMSoft.ViewItemType.GRID,
                    //"caption": "Связанные контакты",
                    "collection": "ContactsCollection",
                    "primaryColumnName": "Id",
                    "columns": [
                        {
                            "name": "Name",
                            "caption": "Название",
                            "dataValueType": BPMSoft.DataValueType.TEXT,
                            "width": 250
                        },
                        {
                            "name": "Gender",
                            "caption": "Пол",
                            "dataValueType": BPMSoft.DataValueType.LOOKUP,
                            "width": 100,
                            "renderer": function(value) {
                                return value && value.displayValue || '';
                            }
                        },
                        {
                            "name": "JobTitle",
                            "caption": "Должность",
                            "dataValueType": BPMSoft.DataValueType.TEXT,
                            "width": 200
                        }
                    ]
                }
            },*/
			// Кнопка для вызова информационного окна с датой.
			{
                "operation": "insert",
                "parentName": "CardContentContainer", // Вставляем в контейнер контента
                "propertyName": "items",
                "name": "EvsAccountContactsDetailV2", // Уникальное имя для нашей детали
                "values": {
                    "itemType": BPMSoft.ViewItemType.DETAIL, // Важно! Указываем тип ДЕТАЛЬ
                },
				"index": 0
			},
			// Кнопка закрытия модального окна.
			{
				"operation": "insert",
				"name": "CloseButton",
				"parentName": "CardContentContainer",
				"propertyName": "items",
				"values": {
					"click": {
						"bindTo": "onCloseButtonClick"
					},
					"itemType": BPMSoft.ViewItemType.BUTTON,
					"style": BPMSoft.controls.ButtonEnums.style.TRANSPARENT,
					"markerValue": "CloseButton",
					"caption": {"bindTo": "Resources.Strings.EvsCloseButtonCaption"},
					"classes": {
						"wrapperClass": ["close-btn"]
					}
				}
			}
		]
	};
});