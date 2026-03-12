define("EvsAccountContactsDetailV2", ["EvsConfigurationConstants"], function (
    consts,
) {
    return {
        entitySchemaName: "Contact",
        attributes: {
            /**
             * Значение фильтра для пола.
             */
            GenderFilterValue: {
                dataValueType: BPMSoft.DataValueType.LOOKUP,
                type: BPMSoft.ViewModelColumnType.VIRTUAL_COLUMN,
                value: null,
            },

            /**
             * Список значений пола для фильтра.
             */
            GenderList: {
                dataValueType: BPMSoft.DataValueType.ENUM,
                type: BPMSoft.ViewModelColumnType.VIRTUAL_COLUMN,
                isCollection: true,
            },
        },
        details: /**SCHEMA_DETAILS*/ {} /**SCHEMA_DETAILS*/,
        methods: {
            /**
             * Скрывает отображение кнопки создания записи (не работает на модалке).
             *
             * @inheritdoc BPMSoft.BaseGridDetailV2#getAddRecordButtonVisible
             * @return {Boolean} Отображать ли кнопку создания записи.
             */
            getAddRecordButtonVisible: function () {
                return false;
            },

            /**
             * Заполняет значения пола для фильтра.
             *
             * @param {*} filter Фильтр.
             * @param {*} list Коллекция значений.
             * @return {*}
             */
            prepareGenderList: function (filter, list) {
                if (!list) {
                    return;
                }

                const items = {
                    male: {
                        value: consts.Gender.MALE,
                        displayValue: consts.GenderDisplayValue.MALE,
                    },
                    female: {
                        value: consts.Gender.FEMALE,
                        displayValue: consts.GenderDisplayValue.FEMALE,
                    },
                };
                list.clear();
                list.loadAll(items);
            },

            /**
             * Выполняет действия после отрисовки.
             *
             * @inheritdoc BPMSoft.BaseGridDetailV2#onRender
             * @override
             */
            onRender: function () {
                this.callParent(arguments);
                this.on(
                    "change:GenderFilterValue",
                    function () {
                        this.reloadGridData();
                    },
                    this,
                );
            },

            /**
             * Возвращает групповой фильтр.
             *
             * @inheritdoc BPMSoft.GridUtilitiesV2#prepareResponseCollectionItem
             * @overridden
             * @returns {BPMSoft.FilterGroup} Групповой фильтр.
             */
            getFilters: function () {
                const filters = this.callParent(arguments);
                const gender = this.get("GenderFilterValue");

                if (gender && gender.value) {
                    filters.add(
                        "GenderFilter",
                        BPMSoft.createColumnFilterWithParameter(
                            BPMSoft.ComparisonType.EQUAL,
                            "Gender",
                            gender.value,
                        ),
                    );
                }
                return filters;
            },

            /**
             * Подготавливает коллекцию строк реестра перед отправкой.
             *
             * @inheritdoc BPMSoft.GridUtilitiesV2#prepareResponseCollectionItem
             * @overriden
             * @param {BPMSoft.BaseViewModel} item Строка реестра.
             */
            prepareResponseCollectionItem: function (item) {
                this.callParent(arguments);
                this.decorateItem(item);
            },

            /**
             *
             * Добавляет стиль для строк реестра.
             * @param {BPMSoft.BaseViewModel} item Строка реестра.
             */
            decorateItem: function (item) {
                const gender = item.getLookupValue("Gender");
                if (Ext.isEmpty(gender)) {
                    item.customStyle = null;
                    return;
                }

                switch (gender) {
                    case consts.Gender.MALE:
                        item.customStyle = {
                            color: "white",
                            background: "blue",
                        };
                        break;
                    case consts.Gender.FEMALE:
                        item.customStyle = {
                            color: "white",
                            background: "red",
                        };
                        break;
                    default:
                        item.customStyle = null;
                }
            },
        },
        diff: /**SCHEMA_DIFF*/ [
            // Обертка для фильтров.
            {
                operation: "insert",
                name: "QuickFilterContainer",
                parentName: "Detail",
                propertyName: "tools",
                values: {
                    itemType: BPMSoft.ViewItemType.CONTAINER,
                    items: [],
                },
                index: 2,
            },
            // Фильтр для пола.
            {
                operation: "insert",
                parentName: "QuickFilterContainer",
                propertyName: "items",
                name: "GenderFilter",
                values: {
                    contentType: BPMSoft.ContentType.ENUM,
                    caption: {
                        bindTo: "Resources.Strings.EvsGenderFilterCaption",
                    },
                    controlConfig: {
                        prepareList: { bindTo: "prepareGenderList" },
                        list: { bindTo: "GenderList" },
                        placeholder: "All Genders",
                    },
                    bindTo: "GenderFilterValue",
                },
            },
        ] /**SCHEMA_DIFF*/,
    };
});
