namespace BPMSoft.Configuration.EvsContactActivityStatsService
{
    using System;
    using System.Collections.Generic;
    using System.Linq;
    using System.ServiceModel;
    using System.ServiceModel.Activation;
    using System.ServiceModel.Web;
    using BPMSoft.Core.Entities;
    using BPMSoft.Web.Common;

    /// <summary>
    /// Сервис сбора статистики для активностей.
    /// </summary>
    [ServiceContract]
    [AspNetCompatibilityRequirements(
        RequirementsMode = AspNetCompatibilityRequirementsMode.Required
    )]
    public class EvsContactActivityStatsService : BaseService
    {
        /// <summary>
        /// Статистика по активности.
        /// </summary>
        /// <param name="Status">Статус активности.</param>
        /// <param name="Number">Количество активностей с заданным статусом.</param>
        public record ActivityStatsResponse(string Status, int Number);

        /// <summary>
        /// Метод для возврата статистики по активностям контакта.
        /// </summary>
        /// <param name="contactId">Id контакта.</param>
        /// <returns>Количество активностей у определенного контакта, у которых он является автором.
        /// Пример возвращаемого значения:
        /// - Статус активности - Кол-во активностей с этим статусом.</returns>
        /// <exception cref="NullReferenceException"></exception>
        [OperationContract]
        [WebGet(
            UriTemplate = "GetContactActivitiesCount?contactId={contactId}",
            ResponseFormat = WebMessageFormat.Json
        )]
        public IEnumerable<ActivityStatsResponse> GetContactActivitiesCount(Guid contactId)
        {
            if (contactId == Guid.Empty)
            {
                throw new ArgumentException(
                    $"Значение {nameof(contactId)} не заполнено.",
                    nameof(contactId)
                );
            }

            var activitySchema = UserConnection.EntitySchemaManager.GetInstanceByName("Activity");
            var esq = new EntitySchemaQuery(activitySchema);

            // Колонка с названием состояния активности.
            var statusNameColumn = esq.AddColumn("Status.Name");
            statusNameColumn.Name = "StatusName";

            // Фильтр по автору.
            var authorFilter = esq.CreateFilterWithParameters(
                FilterComparisonType.Equal,
                "Author",
                contactId
            );
            esq.Filters.Add(authorFilter);

            var entities = esq.GetEntityCollection(UserConnection);

            var stats = entities
                .GroupBy(entity => GetActivityStatusName(entity, statusNameColumn))
                .ToDictionary(grouping => grouping.Key, grouping => grouping.Count());

            // Преобразование в список объектов
            return stats.Select(kvp => new ActivityStatsResponse(kvp.Key, kvp.Value));
        }

        /// <summary>
        /// Возвращает название состояния активности.
        /// </summary>
        /// <param name="entity"></param>
        /// <param name="statusNameColumn"></param>
        /// <returns>Название состояния активности.</returns>
        private static string GetActivityStatusName(
            Entity entity,
            EntitySchemaQueryColumn statusNameColumn
        )
        {
            ArgumentNullException.ThrowIfNull(entity);
            ArgumentNullException.ThrowIfNull(statusNameColumn);

            return entity.GetTypedColumnValue<string>(statusNameColumn.Name);
        }
    }
}
