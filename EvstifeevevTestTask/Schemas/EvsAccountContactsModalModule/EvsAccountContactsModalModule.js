define("EvsAccountContactsModalModule", [], function () {
    /**
     * Модуль для отображения модального окна.
     */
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
         * Задаёт начальное значение названию схемы.
         * @inheritDoc BPMSoft.BaseSchemaModule#initSchemaName
         * @overridden
         */
        initSchemaName: function () {
            if (
                !Ext.isEmpty(this.parameters) &&
                !Ext.isEmpty(this.parameters.schemaName) &&
                typeof this.parameters.schemaName === "string"
            ) {
                this.schemaName = this.parameters.schemaName;
                return;
            }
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
