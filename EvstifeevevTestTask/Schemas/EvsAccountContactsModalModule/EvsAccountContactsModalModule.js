// Модуль модального окна, содержащий переопределенные свойства и методы для корректной работы модального окна.
define("EvsAccountContactsModalModule", [
    "ModalBox",
    "BaseSchemaModuleV2",
], function (ModalBox) {
    Ext.define("BPMSoft.configuration.EvsAccountContactsModalModule", {
        extend: "BPMSoft.BaseSchemaModule",
        alternateClassName: "BPMSoft.EvsAccountContactsModalModule",
        /**
         * @inheritDoc BPMSoft.BaseSchemaModule#generateViewContainerId
         * @overridden
         */
        generateViewContainerId: false,
        /**
         * @inheritDoc BPMSoft.BaseSchemaModule#initSchemaName
         * @overridden
         */
        initSchemaName: function () {
            //this.schemaName = "EvsAccountContactModalPage";
            //this.schemaName = "EvsAccountContactsViewPage";
            this.schemaName = "EvsAccountContactsDetailPage";
        },
    schemaName: "AccountContactsDetailPage", // зададим сразу
    entitySchemaName: "",
// Отладка ошибки про getCardInfo:
		

		
        /**
         * Добавляем метод getCardInfo, который ожидает платформа.
         * @return {Object|null} Информация о карточке (можно вернуть null).
         */
        getCardInfo: function() {
            return {
                schemaName: this.schemaName,
                entitySchemaName: this.entitySchemaName,
                operation: "read",
                id: null
            };
        },
				/**
				 * ############# ######## ## ######### ######### ########## ######## #
				 * ######## ## ######### ### ###### ######## ########## ######.
				 * @overridden
				 */
				initGetCardInfoSubscription: function(typeColumnValue) {
					var typeColumnName = this.get("TypeColumnName");
					if (typeColumnName && typeColumnValue) {
						this.sandbox.subscribe("getCardInfo", function() {
							return this.getCardInfoConfig(typeColumnName, typeColumnValue);
						}, this, [
							this.getChainCardModuleSandboxId(typeColumnValue),
							this.getSimpleAddTaskModuleId()
						]);
					}
				},

				/**
				 * Returns simple task module id.
				 * @private
				 * @return {String} Simple task module identifier.
				 */
				getSimpleAddTaskModuleId: function() {
					return this.sandbox.id + "_SimpleAddTaskModule";
				},
		

				/**
				 * Returns configuration information about card default values and parameters.
				 * @overridden
				 */
				getCardInfoConfig: function(typeColumnName, typeColumnValue) {
					var cardInfo = {
						typeColumnName: typeColumnName,
						typeUId: typeColumnValue
					};
					cardInfo.valuePairs = this.getCardInfoDefaultValues();
					this.set("SchedulerSelection", null);
					return cardInfo;
				},

				/**
				 * Returns activity section default values.
				 * Sends StartDate and DueDate if scheduler has selected interval.
				 * @protected
				 */
				getCardInfoDefaultValues: function() {
					var defaultValues = [];
					var selection = this.get("SchedulerSelection");
					if (selection) {
						defaultValues.push({
							name: "DueDate",
							value: selection.dueDate
						});
						defaultValues.push({
							name: "StartDate",
							value: selection.startDate
						});
					}
					defaultValues.push({
						name: "Participants",
						value: this.getParticipants()
					});
					return defaultValues;
				},
		
		initGetCardInfoSubscriptionSimple: function() {
        	this.sandbox.subscribe("getCardInfo", function() {
        	    return {
        	        schemaName: this.schemaName,
        	        entitySchemaName: this.entitySchemaName,
        	        operation: "read",
        	        id: null
        	    };
        	}, this);
		},
		
// Конец Отладки ошибки про getCardInfo

        // Передаем параметры из модального окна в нашу страницу
        init: function (callback, scope) {
                    this.schemaParameters = this.schemaParameters || {};
                    this.schemaParameters.accountId = this.parameters.accountId;
            this.callParent([
                function () {
					//this.initGetCardInfoSubscriptionSimple();
                    // Сохраняем переданный accountId в параметрах модуля,
                    // чтобы потом передать его в схему страницы
                    this.schemaParameters = this.schemaParameters || {};
                    this.schemaParameters.accountId = this.parameters.accountId;
                    Ext.callback(callback, scope);
                },
                this,
            ]);
        },
        initHistoryState: BPMSoft.emptyFn
    });
    return BPMSoft.EvsAccountContactsModalModule;
});
