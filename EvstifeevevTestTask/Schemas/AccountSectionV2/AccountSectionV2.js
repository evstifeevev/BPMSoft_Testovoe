define('AccountSectionV2', ['AccountSectionV2Resources', 'ModalBox'], function (resources, ModalBox) {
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
				if (typeof currentRowId !== 'string') {
					throw Error(`Неверный формат идентификатора записи (id: ${currentRowId}).`);
				}
				this.loadModalPage(currentRowId);
			},
			/**
			 * Метод инициализирующий загрузку модуля модального окна "Посмотреть контакты".
			 * @param {*} currentRowId Id выбранной записи.
			 */
			loadModalPage: function(currentRowId) {
				// Сохранение sandbox для дальнейшего использования в callback функции выгрузки модуля.
				let sandbox = this.sandbox;
				// Конфигурация отображения модального окна.
				let config = {
					widthPixels: 800,
					heightPixels: 600
				};
				// Название схемы модуля модального окна.
				const moduleName = "EvsAccountContactModalPage";
				// Формирование идентификатора модального окна.
				const moduleId = this.sandbox.id + "_" + moduleName;
				// Указание в качестве контейнера для рендера модального окна модуля "ModalBox".
				const renderTo = ModalBox.show(config, function() {
					// Callback-функция выгрузки модуля.
					sandbox.unloadModule(moduleId, renderTo);
				});
				// Загрузка модуля модального окна.
				sandbox.loadModule(moduleName, {
					id: moduleId,
					renderTo: renderTo,
					keepAlive: true
				});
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
