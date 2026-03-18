export const newConfig =[
    {
        "head": "Birth-Details",
        "body": [
            {
                route: "area-mapping",
                component: "TestingComponent",
                withoutLabel: true,
                key: "areaMapping",
                type: "component",
                nextStep: "property-validation",
                hideInEmployee: true,
                isMandatory: true,
                texts: {
                    header:"BPA_AREA_MAPPING",
                    submitBarLabel: "CS_COMMON_NEXT",
                }
            }
        ]
    },

];