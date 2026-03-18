// import { Loader,Modal ,Card , CardHeader, StatusTable,Row, FormComposer, TextInput} from "@upyog/digit-ui-react-components";
import { FormStep, TextInput, CardLabel, CheckBox, Dropdown, CardHeader, Loader } from "@upyog/digit-ui-react-components";
import React ,{Fragment,useState,useEffect}from "react";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "react-query";
import { Redirect, Route, Switch, useHistory, useLocation, useRouteMatch } from "react-router-dom";
import { newConfig } from "../../../config/Create/config"

const CreateProperty = ({ parentRoute }) => {
  // const queryClient = useQueryClient();
  // const match = useRouteMatch();
  const { t } = useTranslation();
  // const { pathname } = useLocation();
  // const history = useHistory();
  // const stateId = Digit.ULBService.getStateId();

  // const searchResult = {};

  // const stateId = 'pg';
  // const { data: stateData } = Digit.Hooks.useEnabledMDMS(
  //   stateId,
  //   "BPA", 
  //   [
  //     { name: "states" }
  //   ],
  //   {
  //     select: (data) => {
  //       return data?.BPA || {};
  //     },
  //   }
  // );

  // const sessionData = Digit.SessionStorage.get("CITIZEN.AREA.MAPPING");

  const [params, setParams, clearParams] = Digit.Hooks.useSessionStorage("Death_CREATE", {});
  const [applicantName, setApplicantName] = useState("something temporary");
  

  // console.log(params);
  return (
    <React.Fragment>
      Hello this is from death module {applicantName}
      <div style={{marginTop: '10px'}}>
        {/* <FormStep
          config={config}
          onSelect={goNext}
          onSkip={onSkip}
          t={t}
          isDisabled={
            !applicantName
          }
        > */}
          <CardLabel>{`${t("BPA_ADDRESS_LINE_2")}`}</CardLabel>
          <TextInput
            t={t}
            type="text"
            name="applicantName"
            placeholder={t("DEATH_ENTER_APPLICANT_NAME")}
            value={applicantName}
            onChange={(e) => setApplicantName(e.target.value)}
            {...{ pattern: "^[a-zA-Z0-9\\s\\-\\/,.#]*$", title: t("BPA_ADDRESS_ERROR_MESSAGE") }}
          />
        {/* </FormStep> */}
      </div>
    </React.Fragment>
  )
  // return (
  //     <Switch>
  //       {config.map((routeObj, index) => {
  //         const { component, texts, inputs, key } = routeObj;
  //         const Component = typeof component === "string" ? Digit.ComponentRegistryService.getComponent(component) : component;
  //         return (
  //           <Route path={`${match.path}/${routeObj.route}`} key={index}>
  //             <Component config={{ texts, inputs, key }} onSelect={handleSelect} onSkip={handleSkip} t={t} formData={params} onAdd={handleMultiple} />
  //           </Route>
  //         );
  //       })}
  
  //       <Route path={`${match.path}/check`}>
  //         <CheckPage onSubmit={acknowledgement} value={params} />
  //       </Route>
  //       <Route path={`${match.path}/acknowledgement`}>
  //         <BPAAcknowledgement data={params} onSuccess={onSuccess} />
  //       </Route>
  //       <Route>
  //         <Redirect to={`${match.path}/${config.indexRoute}`} />
  //       </Route>
  //     </Switch>
  //   );
};

export default CreateProperty;
