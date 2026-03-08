 /* Модель представления страницы модального окна с подключенным модулем "ModalBox" 
и модулем "EvsAccountContactModalPageCss", содержащим классы стилей. */
define("EvsAccountContactModalPage", ["ModalBox"], function(ModalBox) {
	return {
		methods: {
			/** Метод инициализации модуля. */
			init: function (callback, scope) {
				this.callParent( arguments );
			},
			/** Метод-обработчик нажатия на кнопку "Закрыть". */
			onCloseButtonClick: function() {
				ModalBox.close();
			},
			/** Метод-обработчик нажатия на кнопку "Показать текущую дату". */
			onShowDateButtonClick: function() {
				// Получение текущей даты.
				const date = this.Ext.Date.format(new Date(), "d-m-Y");
				// Вывод информационного модального окна.
				this.showInformationDialog("Текущая дата: " + date);
			}
		},
		diff: [
			// Контейнер заголовка.
			{
				"operation": "insert",
				"name": "HeaderContainer",
				"index": 0,
				"values": {
					"itemType": BPMSoft.ViewItemType.CONTAINER,
					"wrapClass": ["header", "modal-box-page-header-container"],
					"items": []
				}
			},
			// Контейнер лейбла заголовка.
			{
				"operation": "insert",
				"parentName": "HeaderContainer",
				"propertyName": "items",
				"name": "HeaderCaptionContainer",
				"values": {
					"itemType": BPMSoft.ViewItemType.CONTAINER,
					"wrapClass": ["header-name-container"],
					"items": []
				}
			},
			// Лэйбл заголовка.
			{
				"operation": "insert",
				"parentName": "HeaderCaptionContainer",
				"propertyName": "items",
				"name": "HeaderCaption",
				"values": {
					"itemType": BPMSoft.ViewItemType.LABEL,
					"caption": {"bindTo": "Resources.Strings.EvsHeaderCaption"},
				}
			},
			// Обертка контейнера контента.
			{
				"operation": "insert",
				"index": 1,
				"name": "CardContentWrapper",
				"values": {
					"itemType": BPMSoft.ViewItemType.CONTAINER,
					"wrapClass": ["modal-box-card-content-wrap"],
					"items": []
				}
			},
			// Контейнер контента.
			{
				"operation": "insert",
				"parentName": "CardContentWrapper",
				"propertyName": "items",
				"name": "CardContentContainer",
				"values": {
					"itemType": BPMSoft.ViewItemType.CONTAINER,
					/* Использование кастомного класса-обертки стилей 
					из модуля "EvsAccountContactModalPageCss" стилей для содержимого контейнера контента. */
					"wrapClass": ["modal-box-page-content-container"],
					"items": []
				}
			},
			// Кнопка закрытия модального окна.
			{
				"operation": "insert",
				"name": "CloseButton",
				"parentName": "CardContentContainer",
				"propertyName": "items",
				"values": {
					"click": {
						"bindTo": "onCloseButtonClick"
					},
					"itemType": BPMSoft.ViewItemType.BUTTON,
					"style": BPMSoft.controls.ButtonEnums.style.TRANSPARENT,
					"markerValue": "CloseButton",
					"caption": {"bindTo": "Resources.Strings.EvsCloseButtonCaption"},
					"classes": {
						"wrapperClass": ["close-btn"]
					}
				}
			}
		]
	};
});