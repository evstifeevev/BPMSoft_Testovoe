 define('EvsRelatedContactsModalPage', ['BaseModalBoxPage'], function() {
    return {
        messages: {
            // если нужно
        },
        mixins: {},
        attributes: {
            /**
             * Коллекция контактов для отображения в детали.
             */
            ContactsCollection: {
                dataValueType: this.BPMSoft.DataValueType.COLLECTION,
                value: null
            },
            /**
             * Идентификатор контрагента.
             */
            AccountId: {
                dataValueType: this.BPMSoft.DataValueType.GUID,
                value: null
            }
        },
        methods: {
            /**
             * @inheritDoc BaseModalBoxPage#init
             */
            init: function(callback, scope) {
                // Получаем переданные параметры
                var params = this.parameters || {};
                if (params.accountId) {
                    this.set('AccountId', params.accountId);
                }
                this.callParent([function() {
                    this.loadContacts(callback, scope);
                }, this]);
            },

            /**
             * Загрузка связанных контактов через ESQ.
             */
            loadContacts: function(callback, scope) {
                var accountId = this.get('AccountId');
                if (!accountId) {
                    this.set('ContactsCollection', Ext.create('BPMSoft.BaseViewModelCollection'));
                    Ext.callback(callback, scope);
                    return;
                }

                var esq = Ext.create('BPMSoft.EntitySchemaQuery', {
                    rootSchemaName: 'Contact'
                });
                esq.addColumn('Id', 'Id');
                esq.addColumn('Name', 'Name');
                esq.addColumn('Gender', 'Gender'); // или Sex – проверьте точное имя
                esq.addColumn('JobTitle', 'JobTitle');

                var filter = BPMSoft.createColumnFilterWithParameter(
                    BPMSoft.ComparisonType.EQUAL,
                    'Account',
                    accountId
                );
                esq.filters.add('AccountFilter', filter);

                esq.getEntityCollection(function(result) {
                    if (result.success) {
                        var collection = Ext.create('BPMSoft.BaseViewModelCollection');
                        BPMSoft.each(result.collection, function(item) {
                            var model = Ext.create('BPMSoft.BaseViewModel', {
                                values: item.values
                            });
                            collection.add(item.values.Id, model);
                        });
                        this.set('ContactsCollection', collection);
                    } else {
                        this.showInformationDialog(result.errorInfo.message);
                    }
                    Ext.callback(callback, scope);
                }, this);
            },

            /**
             * @inheritDoc BaseModalBoxPage#onCloseModalBox
             */
            onCloseModalBox: function() {
                // Дополнительные действия при закрытии, если нужны
                this.callParent(arguments);
            }
        },
        diff: [
           {
    "operation": "insert",
    "parentName": "CardContentWrapper",
    "propertyName": "items",
    "name": "GridContainer",
    "values": {
            "itemType": BPMSoft.ViewItemType.GRID,
            "caption": 'Связанные контакты',
            "collection": "ContactsCollection",
            "activeRow": "ActiveRow",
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
},
    // Контейнер для грида внутри CardContentWrapper (который уже есть в BaseModalBoxPage)
    {
        "operation": "insert",
        "parentName": "CardContentWrapper",
        "propertyName": "items",
        "name": "ContactsGrid",
        "values": {
            "itemType": BPMSoft.ViewItemType.GRID,
            "caption": 'Связанные контакты',
            "collection": "ContactsCollection",
            "activeRow": "ActiveRow",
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
    }
        ]
    };
});