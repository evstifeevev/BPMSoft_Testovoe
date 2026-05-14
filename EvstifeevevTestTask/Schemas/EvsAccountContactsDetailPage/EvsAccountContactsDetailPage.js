define("EvsAccountContactsDetailPage", [
    "ModalBox",
    "EvsConfigurationConstants",
	"css!EvsAccountContactsViewPageCss"
], function (ModalBox, consts) {
    return {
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
                },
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
                this.callParent(arguments);
            },

            /**
             * Убирает значения по умолчанию, чтобы деталь подгружалась
             * без ошибок в модальном окне.
             * @inheritdoc BPMSoft.BasePageV2#getDefaultValues
             * @override
             */
            getDefaultValues: BPMSoft.emptyFn,

            /**
             * Обработчик нажатия на кнопку "Закрыть".
             */
            onEvsCloseButtonClick: function () {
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
                    wrapClass: ["evs-header-name-container"],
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
                    wrapClass: ["header-label"],
                },
            },
            // Основной контейнер.
            {
                operation: "insert",
                name: "MainContainer",
                values: {
                    itemType: BPMSoft.ViewItemType.CONTAINER,
                    wrapClass: ["evs-main-container"],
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
                name: "EvsCloseButton",
                parentName: "MainContainer",
                propertyName: "items",
                values: {
                    click: {
                        bindTo: "onEvsCloseButtonClick",
                    },
                    itemType: BPMSoft.ViewItemType.BUTTON,
                    style: BPMSoft.controls.ButtonEnums.style.ORANGE,
                    markerValue: "EvsCloseButton",
                    caption: {
                        bindTo: "Resources.Strings.EvsCloseButtonCaption",
                    },
                },
            },
            // Скрываем блок полей.
            {
                operation: "remove",
                name: "CardContentWrapper",
            },
        ],
    };
});
