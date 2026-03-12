// Модуль модального окна, содержащий переопределенные свойства и методы для корректной работы модального окна.
define("EvsAccountContactsModalModule", [
    "ModalBox",
    "css!EvsAccountContactsModalModuleCss",
], function (ModalBox) {
    Ext.define("BPMSoft.configuration.EvsAccountContactsModalModule", {
        extend: "BPMSoft.BaseSchemaModule",
        alternateClassName: "BPMSoft.EvsAccountContactsModalModule",
        /**
         * Не выполнять генерацию id для обертки.
         * @inheritDoc BPMSoft.BaseSchemaModule#generateViewContainerId
         * @overridden
         */
        generateViewContainerId: false,
        /**
         * Выполняется при инициализации названия схемы.
         * @inheritDoc BPMSoft.BaseSchemaModule#initSchemaName
         * @overridden
         */
        initSchemaName: function () {
            this.schemaName = "EvsAccountContactsDetailPage";
        },
        /**
         * Не связываем модуль с какой-либо сущностью.
         */
        entitySchemaName: "",
        /**
         * Не публикуем запись в цепочку состояний.
         * @inheritDoc BPMSoft.BaseSchemaModule#initHistoryState
         * @overridden
         */
        initHistoryState: BPMSoft.emptyFn,
    });
    return BPMSoft.EvsAccountContactsModalModule;
});
