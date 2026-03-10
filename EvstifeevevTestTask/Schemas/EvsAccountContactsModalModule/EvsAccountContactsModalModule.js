// Модуль модального окна, содержащий переопределенные свойства и методы для корректной работы модального окна.
define("EvsAccountContactsModalModule", ["ModalBox", "BaseSchemaModuleV2"],
	function(ModalBox) {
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
			initSchemaName: function() {
				//this.schemaName = "EvsAccountContactModalPage";
				this.schemaName = "EvsAccountContactsViewPage";
			},
			/**
				* @inheritDoc BPMSoft.BaseSchemaModule#initHistoryState
				* @overridden
			*/
			messages: {
				"getCardInfo": {
					mode: BPMSoft.MessageMode.PTP,
					direction: BPMSoft.MessageDirectionType.SUBSCRIBE
				}
			},
			initHistoryState: BPMSoft.emptyFn,
			getCardInfo: BPMSoft.emptyFn
		});
		return BPMSoft.EvsAccountContactsModalModule;
	});