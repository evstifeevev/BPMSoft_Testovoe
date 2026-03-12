define("AccountSectionV2", ["AccountSectionV2Resources", "ModalBox"], function (
    resources,
    ModalBox,
) {
    return {
        entitySchemaName: "Account",
        methods: {
            // Метод инициализирующий загрузку модуля модального окна.
            loadModalPage: function (accountId) {
                // Сохранение sandbox для дальнейшего использования в callback функции выгрузки модуля.
                let sandbox = this.sandbox;
                // Конфигурация отображения модального окна.
                let config = {
                    widthPixels: 800,
                    heightPixels: 600,
                };
                // Название схемы модуля модального окна.
                const moduleName = "EvsAccountContactsModalModule";
                // Формирование идентификатора модального окна.
                const moduleId = this.sandbox.id + "_" + moduleName;
                // Указание в качестве контейнера для рендера модального окна модуля "ModalBox".
                const renderTo = ModalBox.show(config, function () {
                    // Callback-функция выгрузки модуля.
                    sandbox.unloadModule(moduleId, renderTo);
                });
                // Загрузка модуля модального окна.
                sandbox.loadModule(moduleName, {
                    id: moduleId,
                    renderTo: renderTo,
                    keepAlive: true,
                    parameters: { accountId: accountId }, // Передаем accountId в модуль
                });
            },
            // Метод-обработчик нажатие на кнопку "OpenModalButton"
            onOpenModalButtonClick: function () {
                this.loadModalPage();
            },
            /**
             * Переопределение базового метода действий выбранной записи.
             * @param {*} buttonTag Тег кнопки.
             * @param {*} currentRowId Id выбранной записи.
             */
            onActiveRowAction: function (buttonTag, currentRowId) {
                switch (buttonTag) {
                    case "showAccountContactsButton":
                        this.showAccountContacts(currentRowId);
                        break;
                    default:
                        this.callParent(arguments);
                        break;
                }
            },
            /**
             * Обработчик кнопки "Посмотреть контакты".
             * @param {*} currentRowId Id выбранной записи.
             */
            showAccountContactsOld: function (currentRowId) {
                if (typeof currentRowId !== "string") {
                    throw Error(
                        `Неверный формат идентификатора записи (id: ${currentRowId}).`,
                    );
                }
                this.loadModalPageOld(currentRowId);
                //this.openContactsModal(currentRowId);
            },
            /**
             * Метод инициализирующий загрузку модуля модального окна "Посмотреть контакты".
             * @param {*} currentRowId Id выбранной записи.
             */
            loadModalPageOld: function (currentRowId) {
                // Сохранение sandbox для дальнейшего использования в callback функции выгрузки модуля.
                let sandbox = this.sandbox;
                // Конфигурация отображения модального окна.
                let config = {
                    widthPixels: 800,
                    heightPixels: 600,
                };
                // Название схемы модуля модального окна.
                const moduleName = "EvsModalModule";
                // Формирование идентификатора модального окна.
                const moduleId = this.sandbox.id + "_" + moduleName;
                // Указание в качестве контейнера для рендера модального окна модуля "ModalBox".
                const renderTo = ModalBox.show(config, function () {
                    // Callback-функция выгрузки модуля.
                    sandbox.unloadModule(moduleId, renderTo);
                });
                // Загрузка модуля модального окна.
                sandbox.loadModule(moduleName, {
                    id: moduleId,
                    renderTo: renderTo,
                    keepAlive: true,
                });
            },

            openContactsModal: function (accountId) {
                const sandbox = this.sandbox;
                const moduleName = "EvsRelatedContactsModalPage";
                const moduleId = sandbox.id + "_" + moduleName;
                const renderTo = ModalBox.show(
                    { width: 800, height: 600 },
                    function () {
                        sandbox.unloadModule(moduleId, renderTo);
                    },
                );
                sandbox.loadModule(moduleName, {
                    id: moduleId,
                    renderTo: renderTo,
                    keepAlive: true,
                    parameters: { accountId: accountId },
                });
            },
            /**
             * Обработчик кнопки "Посмотреть контакты".
             */
            showAccountContacts: function () {
                const accountId = this.getActiveRow().get("Id");
                this.loadModalPage(accountId);
            },

            /**
             * Загрузка модального окна с передачей идентификатора контрагента.
             * @param {String} accountId Идентификатор контрагента.
             */
            loadModalPageOld2: function (accountId) {
                const sandbox = this.sandbox;
                const moduleName = "EvsAccountContactsModalModule";
                const moduleId = sandbox.id + "_" + moduleName;
                const config = {
                    widthPixels: 800,
                    heightPixels: 600,
                };
                const renderTo = ModalBox.show(config, function () {
                    sandbox.unloadModule(moduleId, renderTo);
                });
				
                /*sandbox.loadModule(moduleName, {
                    id: moduleId,
                    renderTo: renderTo.id,
                    keepAlive: true,
                    parameters: { accountId: accountId }, // передаём параметр в страницу
                });*/
				
                BPMSoft.loadModule(moduleName, {
                    renderTo: renderTo.id,
                    parameters: { accountId: accountId }, // передаём параметр в страницу
                });
            },
        },
        details: /**SCHEMA_DETAILS*/ {} /**SCHEMA_DETAILS*/,
        diff: /**SCHEMA_DIFF*/ [
            // Добавление кнопки для открытия модального окна в список модификаций (diff) страницы редактирования контакта.
            {
                // Операция — добавление.
                operation: "insert",
                // Название кнопки для текущей страницы, должно быть уникальным в рамках одного массива модификаций.
                name: "OpenModalButton",
                // Параметры добавляемого значения.
                values: {
                    // Тип данных — кнопка.
                    itemType: BPMSoft.ViewItemType.BUTTON,
                    // Надпись на кнопке.
                    caption: {
                        bindTo: "Resources.Strings.UsrOpenModalButtonCaption",
                    },
                    // Обработка нажатия на кнопку.
                    click: {
                        // Вызов метода после нажатия на кнопку.
                        bindTo: "onOpenModalButtonClick",
                    },
                    // Активна ли кнопка.
                    enabled: true,
                    // Стиль для корректировки отступа для кнопки.
                    classes: { textClass: ["actions-button-margin-right"] },
                    // Параметры отображения на странице.
                    layout: {
                        column: 1,
                        row: 12,
                        colSpan: 2,
                        rowSpan: 1,
                    },
                },
                // Название контейнера для рендера кнопки.
                parentName: "SeparateModeActionButtonsLeftContainer",
                // Свойство контейнера, в которое будет добавлена кнопка.
                propertyName: "items",
                // Порядковый номер нового элемента в контейнере.
                index: 0,
            },
            // Кнопка "Посмотреть контакты".
            {
                operation: "insert",
                name: "LookupContactsButton",
                parentName: "DataGrid",
                propertyName: "activeRowActions",
                values: {
                    caption:
                        resources.localizableStrings
                            .LookupContactsButtonCaption,
                    className: "BPMSoft.Button",
                    style: BPMSoft.controls.ButtonEnums.style.DEFAULT,
                    tag: "showAccountContactsButton",
                },
            },
        ] /**SCHEMA_DIFF*/,
    };
});
