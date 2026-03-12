define("AccountSectionV2", ["AccountSectionV2Resources", "ModalBox"], function (
    resources, ModalBox
) {
    return {
        entitySchemaName: "Account",
        methods: {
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
             * Метод инициализирующий загрузку модуля модального окна для контактов контрагента.
			 * @param {Guid} accountId Идентификатор контрагента.
             */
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
                    parameters: { accountId: accountId },
                });
            },
        },
        details: /**SCHEMA_DETAILS*/ {} /**SCHEMA_DETAILS*/,
        diff: /**SCHEMA_DIFF*/ [
            // Кнопка "Посмотреть контакты".
            {
                operation: "insert",
                name: "LookupContactsButton",
                parentName: "DataGrid",
                propertyName: "activeRowActions",
                index: 0,
                values: {
                    caption: resources.localizableStrings.EvsLookupContactsButtonCaption,
                    className: "BPMSoft.Button",
                    style: BPMSoft.controls.ButtonEnums.style.DEFAULT,
                    tag: "showAccountContactsButton",
                },
            },
        ] /**SCHEMA_DIFF*/,
    };
});
