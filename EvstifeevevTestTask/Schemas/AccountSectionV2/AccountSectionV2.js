define('AccountSectionV2', ['AccountSectionV2Resources'], function (resources) {
	return {
		entitySchemaName: 'Account',
		methods: {
			/**
			 * Переопределение базового метода действий выбранной записи.
			 * @param {*} buttonTag Тег кнопки.
			 * @param {*} currentRowId Id выбранной записи.
			 */
			onActiveRowAction: function (buttonTag, currentRowId) {
				switch (buttonTag) {
					case 'showAccountContactsButton':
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
			showAccountContacts: function (currentRowId) {
				alert('squewerwerwerwerwer');
			},
		},
		details: /**SCHEMA_DETAILS*/ {} /**SCHEMA_DETAILS*/,
		diff: /**SCHEMA_DIFF*/ [
			// Кнопка "Посмотреть контакты".
			{
				operation: 'insert',
				name: 'LookupContactsButton',
				parentName: 'DataGrid',
				propertyName: 'activeRowActions',
				values: {
					caption: resources.localizableStrings.LookupContactsButtonCaption,
					className: 'BPMSoft.Button',
					style: BPMSoft.controls.ButtonEnums.style.DEFAULT,
					tag: 'showAccountContactsButton',
				},
			},
		] /**SCHEMA_DIFF*/,
	};
});
