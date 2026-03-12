define("EvsConfigurationConstants", [
    "EvsConfigurationConstantsResources",
], function (resources) {
    /**
     * Идентификатор пола.
     */
    const gender = {
        MALE: "eeac42ee-65b6-df11-831a-001d60e938c6",
        FEMALE: "fc2483f8-65b6-df11-831a-001d60e938c6",
    };

    /**
     * Отображаемое значение пола.
     */
    const genderDisplayValue = {
        MALE: resources.localizableStrings.EvsGenderMaleDisplayValue,
        FEMALE: resources.localizableStrings.EvsGenderFemaleDisplayValue,
    };

    return {
        Gender: gender,
        GenderDisplayValue: genderDisplayValue,
    };
});
