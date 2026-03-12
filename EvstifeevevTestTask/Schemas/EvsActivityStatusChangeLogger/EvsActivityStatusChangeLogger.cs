namespace BPMSoft.Configuration
{
    using System;
    using System.Threading;
    using BPMSoft.Common;
    using BPMSoft.Core;
    using BPMSoft.Core.Entities;
    using BPMSoft.Core.Entities.Events;
    using global::Common.Logging;

    /// <summary>
    /// Логгер изменения состояния активности.
    /// </summary>
    [EntityEventListener(SchemaName = nameof(Activity))]
    public class EvsActivityStatusChangeLogger : BaseEntityEventListener
    {
        /// <summary>
        /// Логгер.
        /// </summary>
        private static readonly ILog _log = LogManager.GetLogger("EvsActivityStatusChangeLogger");

        /// <summary>
        /// Старое значение статуса активности.
        /// </summary>
        private Guid _oldStatusId = Guid.Empty;

        /// <summary>
        /// Оработчик события "Сохранено".
        /// </summary>
        /// <param name="sender">Объект активности.</param>
        /// <param name="e">Аргументы события.</param>
        public override void OnSaving(object sender, EntityBeforeEventArgs e)
        {
            var entity = (Entity)sender;
            _oldStatusId = entity.GetTypedOldColumnValue<Guid>("StatusId");
            base.OnSaving(sender, e);
        }

        /// <summary>
        /// Оработчик события "Сохранено".
        /// </summary>
        /// <param name="sender">Объект активности.</param>
        /// <param name="e">Аргументы события.</param>
        public override void OnSaved(object sender, EntityAfterEventArgs e)
        {
            base.OnSaved(sender, e);
            var entity = (Entity)sender;

            var userConnection = entity.UserConnection;
            ProcessStatusChange(entity, userConnection);
        }

        /// <summary>
        /// Обрабатывает изменение состояния.
        /// </summary>
        /// <param name="entity">Сущность активности.</param>
        /// <param name="userConnection">Контекст соединения.</param>
        private void ProcessStatusChange(Entity entity, UserConnection userConnection)
        {
            if (entity.IsInInserting)
            {
                return;
            }

            var statusId = entity.GetTypedColumnValue<Guid>("StatusId");

            if (_oldStatusId == Guid.Empty || _oldStatusId == statusId)
            {
                return;
            }

            _oldStatusId = statusId;

            var newStatusName = GetStatusName(userConnection, statusId);
            if (string.IsNullOrEmpty(newStatusName))
            {
                throw new InvalidOperationException(
                    $"Не удалось найти название для состояния {statusId} активности {entity.PrimaryColumnValue}."
                );
            }

            string userName;
            try
            {
                userName = userConnection.CurrentUser.ContactName ?? string.Empty;
            }
            catch (InvalidObjectStateException ex)
            {
                // ContactName не был загружен, пробуем загрузить из БД.
                userName = GetUserContactName(userConnection, userConnection.CurrentUser.Id);
            }

            if (string.IsNullOrEmpty(userName))
            {
                _log.Warn(
                    $"Активность изменил безымянный пользователь (id: {userConnection.CurrentUser.Id})."
                );
                userName = "Безымянный пользователь";
            }

            var message =
                $"<div>{userName} изменил(а) статус активности на '{newStatusName}'.</div>";

            CreateSocialMessageEntry(userConnection, entity.PrimaryColumnValue, message);
        }

        /// <summary>
        /// Получает название состояния по его Id.
        /// </summary>
        /// <param name="userConnection">Контекст соединения.</param>
        /// <param name="statusId">Id состояния.</param>
        /// <returns>Название состояния.</returns>
        private string GetStatusName(UserConnection userConnection, Guid statusId)
        {
            // Ищем название в соответствии с локалью текущего контекста.
            var esq = new EntitySchemaQuery(userConnection.EntitySchemaManager, "ActivityStatus")
            {
                UseAdminRights = false,
            };
            esq.AddColumn("Name");

            try
            {
                var entity = esq.GetEntity(userConnection, statusId);
                return entity.GetTypedColumnValue<string>("Name");
            }
            catch (Exception ex)
            {
                _log.Error($"Не удалось получить название состояния {statusId}: {ex}");
            }

            return string.Empty;
        }

        /// <summary>
        /// Получает ФИО пользователя по его Id.
        /// </summary>
        /// <param name="userConnection">Контекст соединения.</param>
        /// <param name="userId">Id пользователя.</param>
        /// <returns>ФИО пользователя или пустую строку.</returns>
        private string GetUserContactName(UserConnection userConnection, Guid userId)
        {
            if (userId.Equals(Guid.Empty))
            {
                return string.Empty;
            }

            // Ищем ФИО пользователя.
            var esq = new EntitySchemaQuery(userConnection.EntitySchemaManager, "SysAdminUnit")
            {
                UseAdminRights = false,
            };

            var contactNameColumnName = esq.AddColumn("Contact.Name").Name;

            var entity = esq.GetEntity(userConnection, userId);

            if (entity != null)
            {
                return entity.GetTypedColumnValue<string>(contactNameColumnName);
            }

            return string.Empty;
        }

        /// <summary>
        /// Создает новую запись в ленту.
        /// </summary>
        /// <param name="userConnection">Контекст соединения.</param>
        /// <param name="activityId">Id активности.</param>
        /// <param name="message">Текст сообщения.</param>
        private void CreateSocialMessageEntry(
            UserConnection userConnection,
            Guid activityId,
            string message
        )
        {
            var activitySchema = userConnection.EntitySchemaManager.GetInstanceByName("Activity");
            var activitySchemaUId = activitySchema.UId;
            var messageSchema = userConnection.EntitySchemaManager.GetInstanceByName(
                "SocialMessage"
            );
            var socialMessage = messageSchema.CreateEntity(userConnection);

            socialMessage.SetDefColumnValues();
            socialMessage.SetColumnValue("EntitySchemaUId", activitySchemaUId);
            socialMessage.SetColumnValue("EntityId", activityId);
            socialMessage.SetColumnValue("Message", message);

            if (!socialMessage.Save())
            {
                _log.Error($"Не удалось создать запись в ленту для активности {activityId}");
            }
        }
    }
}
