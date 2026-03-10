 // Модуль модального окна, содержащий переопределенные свойства и методы для корректной работы модального окна.
define("EvsModalModule", ["ModalBox", "BaseSchemaModuleV2"],
	function(ModalBox) {
		Ext.define("BPMSoft.configuration.EvsModalModule", {
			extend: "BPMSoft.BaseSchemaModule",
			alternateClassName: "BPMSoft.EvsModalModule",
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
				this.schemaName = "EvsClientUnit_119d276";
			},
			/**
				* @inheritDoc BPMSoft.BaseSchemaModule#initHistoryState
				* @overridden
			*/
			initHistoryState: BPMSoft.emptyFn,
		});
		return BPMSoft.EvsModalModule;
	});