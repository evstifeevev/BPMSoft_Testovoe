define("EvsAccountContactsDetailV2", [], function() {
	return {
		entitySchemaName: "Contact",
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/,
		methods: {
            // Пример: скрываем кнопку "Добавить" только в этой детали
            getAddRecordButtonVisible: function() {
                return false; 
            },
            // Пример: добавляем специфический фильтр (например, только активные)
            getFilters: function() {
                var filters = this.callParent(arguments);
               /* filters.add("ActiveFilter", this.Terrasoft.createColumnFilterWithParameter(
                    this.Terrasoft.ComparisonType.EQUAL, "Active", true));*/
                return filters;
            }
		}
	};
});
