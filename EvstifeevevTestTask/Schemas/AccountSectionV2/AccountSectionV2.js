define("AccountSectionV2", ["AccountSectionV2Resources", "ModalBox"], function (
    resources,
    ModalBox,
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
                    case "evsShowAccountContactsButton":
                        this.evsShowAccountContacts(currentRowId);
                        break;
                    default:
                        this.callParent(arguments);
                        break;
                }
            },

            /**
             * Обработчик кнопки "Посмотреть контакты".
             */
            evsShowAccountContacts: function () {
                const activeRow = this.getActiveRow();
                if (!activeRow) {
                    this.showInformationDialog("Не выбрана запись контрагента");
                    return;
                }

                const accountId = activeRow.get("Id");
                this.evsShowContactsModalPage(accountId);
            },

            /**
             * Показывает модуль модального окна для контактов контрагента.
             * @param {Guid} accountId Идентификатор контрагента.
             */
            evsShowContactsModalPage: function (accountId) {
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
                    keepAlive: false,
                    parameters: {
                        schemaName: "EvsAccountContactsDetailPage",
                        accountId: accountId,
                    },
                });
            },
        },
        details: /**SCHEMA_DETAILS*/ {} /**SCHEMA_DETAILS*/,
        diff: /**SCHEMA_DIFF*/ [
            // Кнопка "Посмотреть контакты".
            {
                operation: "insert",
                name: "EvsLookupContactsButton",
                parentName: "DataGrid",
                propertyName: "activeRowActions",
                index: 0,
                values: {
                    caption:
                        resources.localizableStrings
                            .EvsLookupContactsButtonCaption,
                    className: "BPMSoft.Button",
                    style: BPMSoft.controls.ButtonEnums.style.DEFAULT,
                    tag: "evsShowAccountContactsButton",
                },
            },
        ] /**SCHEMA_DIFF*/,
    };
});
