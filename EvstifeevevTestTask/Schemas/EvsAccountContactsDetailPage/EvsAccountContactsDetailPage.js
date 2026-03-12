define("EvsAccountContactsDetailPage", ["ModalBox", "EvsConfigurationConstants"], function (ModalBox, consts) {
    return {
        entitySchemaName: "",
        attributes: {
            /**
             * Идентификатор контрагента.
             */
            AccountId: {
                dataValueType: BPMSoft.DataValueType.GUID,
                value: null,
            },
        },
        details: {
            /**
             * Деталь контактов контрагента.
             */
            EvsAccountContactsDetailV2: {
                schemaName: "EvsAccountContactsDetailV2",
                entitySchemaName: "Contact",
                caption: "Контакты контрагента",
                filter: {
                    masterColumn: "AccountId",
                    detailColumn: "Account",
                }
            },
        },
        methods: {
            /**
			 * Инициализация схемы.
             * @inheritdoc BPMSoft.BasePageV2#init
             * @override
             */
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
             * Убирает значения по умолчанию, чтобы деталь подгружалась
             * без ошибок в модальном окне.
             * @inheritdoc BPMSoft.BasePageV2#getDefaultValues
             * @override
             */
            getDefaultValues: BPMSoft.emptyFn,
            /** Метод-обработчик нажатия на кнопку "Закрыть". */
            onCloseButtonClick: function () {
                ModalBox.close();
            },
        },
        diff: [
            // Контейнер заголовка.
            {
                operation: "insert",
                name: "HeaderContainer",
                index: 0,
                values: {
                    itemType: BPMSoft.ViewItemType.CONTAINER,
                    wrapClass: ["header", "modal-box-page-header-container"],
                    items: [],
                },
            },
            // Контейнер лейбла заголовка.
            {
                operation: "insert",
                parentName: "HeaderContainer",
                propertyName: "items",
                name: "HeaderCaptionContainer",
                values: {
                    itemType: BPMSoft.ViewItemType.CONTAINER,
                    wrapClass: ["header-name-container"],
                    items: [],
                },
            },
            // Лэйбл заголовка.
            {
                operation: "insert",
                parentName: "HeaderCaptionContainer",
                propertyName: "items",
                name: "HeaderCaption",
                values: {
                    itemType: BPMSoft.ViewItemType.LABEL,
                    caption: { bindTo: "Resources.Strings.EvsHeaderCaption" },
                },
            },
            // Основной контейнер.
            {
                operation: "insert",
                name: "MainContainer",
                values: {
                    itemType: BPMSoft.ViewItemType.CONTAINER,
                    items: [],
                },
            },
            // Деталь контактов контрагента.
            {
                operation: "insert",
                parentName: "MainContainer",
                propertyName: "items",
                name: "EvsAccountContactsDetailV2",
                values: {
                    itemType: BPMSoft.ViewItemType.DETAIL,
                },
            },
            // Кнопка закрытия модального окна.
            {
                operation: "insert",
                name: "CloseButton",
                parentName: "MainContainer",
                propertyName: "items",
                values: {
                    click: {
                        bindTo: "onCloseButtonClick",
                    },
                    itemType: BPMSoft.ViewItemType.BUTTON,
                    style: BPMSoft.controls.ButtonEnums.style.ORANGE,
                    markerValue: "CloseButton",
                    caption: {
                        bindTo: "Resources.Strings.EvsCloseButtonCaption",
                    },
                    classes: {
                        wrapperClass: ["close-btn"],
                    },
                },
            },
        ],
    };
});
