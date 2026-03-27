(window["dataSourceManagement_bundle_jsonpfunction"] = window["dataSourceManagement_bundle_jsonpfunction"] || []).push([[1],{

/***/ "./public/components/breadcrumbs.ts":
/*!******************************************!*\
  !*** ./public/components/breadcrumbs.ts ***!
  \******************************************/
/*! exports provided: getListBreadcrumbs, getCreateBreadcrumbs, getEditBreadcrumbs */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getListBreadcrumbs", function() { return getListBreadcrumbs; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getCreateBreadcrumbs", function() { return getCreateBreadcrumbs; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getEditBreadcrumbs", function() { return getEditBreadcrumbs; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */


function getListBreadcrumbs() {
  return [{
    text: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('dataSourcesManagement.dataSources.listBreadcrumb', {
      defaultMessage: 'Data sources'
    }),
    href: `/`
  }];
}
function getCreateBreadcrumbs() {
  return [...getListBreadcrumbs(), {
    text: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('dataSourcesManagement.dataSources.createBreadcrumb', {
      defaultMessage: 'Create data source'
    }),
    href: `/create`
  }];
}
function getEditBreadcrumbs(dataSource) {
  return [...getListBreadcrumbs(), {
    text: dataSource.title,
    href: `/${dataSource.id}`
  }];
}

/***/ }),

/***/ "./public/components/create_button/create_button.tsx":
/*!***********************************************************!*\
  !*** ./public/components/create_button/create_button.tsx ***!
  \***********************************************************/
/*! exports provided: CreateButton */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CreateButton", function() { return CreateButton; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__);
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */




const CreateButton = ({
  history,
  isEmptyState,
  dataTestSubj
}) => {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], {
    "data-test-subj": dataTestSubj,
    fill: isEmptyState ? false : true,
    onClick: () => history.push('/create')
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["FormattedMessage"], {
    id: "dataSourcesManagement.dataSourceListing.createButton",
    defaultMessage: "Create data source connection"
  }));
};

/***/ }),

/***/ "./public/components/create_button/index.tsx":
/*!***************************************************!*\
  !*** ./public/components/create_button/index.tsx ***!
  \***************************************************/
/*! exports provided: CreateButton */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _create_button__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./create_button */ "./public/components/create_button/create_button.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "CreateButton", function() { return _create_button__WEBPACK_IMPORTED_MODULE_0__["CreateButton"]; });

/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */



/***/ }),

/***/ "./public/components/create_data_source_wizard/components/create_form/create_data_source_form.tsx":
/*!********************************************************************************************************!*\
  !*** ./public/components/create_data_source_wizard/components/create_form/create_data_source_form.tsx ***!
  \********************************************************************************************************/
/*! exports provided: CreateDataSourceForm */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CreateDataSourceForm", function() { return CreateDataSourceForm; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _data_source_common_data_sources__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../../data_source/common/data_sources */ "plugin/dataSource/common/data_sources");
/* harmony import */ var _data_source_common_data_sources__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_data_source_common_data_sources__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../types */ "./public/types.ts");
/* harmony import */ var _header__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../header */ "./public/components/create_data_source_wizard/components/header/index.ts");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _validation__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../validation */ "./public/components/validation/index.ts");
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../utils */ "./public/components/utils.ts");
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */











class CreateDataSourceForm extends react__WEBPACK_IMPORTED_MODULE_0___default.a.Component {
  constructor(props, context) {
    super(props, context);
    _defineProperty(this, "context", void 0);
    _defineProperty(this, "authOptions", []);
    _defineProperty(this, "isNoAuthOptionEnabled", void 0);
    _defineProperty(this, "authenticationMethodRegistery", void 0);
    /* Validations */
    _defineProperty(this, "isFormValid", () => {
      return Object(_validation__WEBPACK_IMPORTED_MODULE_8__["performDataSourceFormValidation"])(this.state, this.props.existingDatasourceNamesList, '', this.authenticationMethodRegistery);
    });
    /* Events */
    _defineProperty(this, "onChangeTitle", e => {
      this.setState({
        title: e.target.value
      });
    });
    _defineProperty(this, "validateTitle", () => {
      const isValid = Object(_validation__WEBPACK_IMPORTED_MODULE_8__["isTitleValid"])(this.state.title, this.props.existingDatasourceNamesList, '');
      this.setState({
        formErrorsByField: {
          ...this.state.formErrorsByField,
          title: isValid.valid ? [] : [isValid.error]
        }
      });
    });
    _defineProperty(this, "onChangeDescription", e => {
      this.setState({
        description: e.target.value
      });
    });
    _defineProperty(this, "onChangeEndpoint", e => {
      this.setState({
        endpoint: e.target.value
      });
    });
    _defineProperty(this, "validateEndpoint", () => {
      const isValid = Object(_utils__WEBPACK_IMPORTED_MODULE_9__["isValidUrl"])(this.state.endpoint);
      this.setState({
        formErrorsByField: {
          ...this.state.formErrorsByField,
          endpoint: isValid ? [] : ['']
        }
      });
    });
    _defineProperty(this, "onChangeAuthType", authType => {
      const credentials = this.state.auth.credentials;
      const registeredAuthCredentials = Object(_utils__WEBPACK_IMPORTED_MODULE_9__["extractRegisteredAuthTypeCredentials"])(credentials !== null && credentials !== void 0 ? credentials : {}, authType, this.authenticationMethodRegistery);
      this.setState({
        auth: {
          ...this.state.auth,
          type: authType,
          credentials: {
            ...registeredAuthCredentials
          }
        }
      });
    });
    _defineProperty(this, "onChangeSigV4ServiceName", service => {
      this.setState({
        auth: {
          ...this.state.auth,
          credentials: {
            ...this.state.auth.credentials,
            service
          }
        }
      });
    });
    _defineProperty(this, "onChangeUsername", e => {
      this.setState({
        auth: {
          ...this.state.auth,
          credentials: {
            ...this.state.auth.credentials,
            username: e.target.value
          }
        }
      });
    });
    _defineProperty(this, "validateUsername", () => {
      var _this$state$auth$cred;
      const isValid = !!((_this$state$auth$cred = this.state.auth.credentials.username) !== null && _this$state$auth$cred !== void 0 && _this$state$auth$cred.trim().length);
      this.setState({
        formErrorsByField: {
          ...this.state.formErrorsByField,
          createCredential: {
            ...this.state.formErrorsByField.createCredential,
            username: isValid ? [] : ['']
          }
        }
      });
    });
    _defineProperty(this, "onChangePassword", e => {
      this.setState({
        auth: {
          ...this.state.auth,
          credentials: {
            ...this.state.auth.credentials,
            password: e.target.value
          }
        }
      });
    });
    _defineProperty(this, "validatePassword", () => {
      const isValid = !!this.state.auth.credentials.password;
      this.setState({
        formErrorsByField: {
          ...this.state.formErrorsByField,
          createCredential: {
            ...this.state.formErrorsByField.createCredential,
            password: isValid ? [] : ['']
          }
        }
      });
    });
    _defineProperty(this, "onChangeRegion", e => {
      this.setState({
        auth: {
          ...this.state.auth,
          credentials: {
            ...this.state.auth.credentials,
            region: e.target.value
          }
        }
      });
    });
    _defineProperty(this, "validateRegion", () => {
      var _this$state$auth$cred2;
      const isValid = !!((_this$state$auth$cred2 = this.state.auth.credentials.region) !== null && _this$state$auth$cred2 !== void 0 && _this$state$auth$cred2.trim().length);
      this.setState({
        formErrorsByField: {
          ...this.state.formErrorsByField,
          awsCredential: {
            ...this.state.formErrorsByField.awsCredential,
            region: isValid ? [] : ['']
          }
        }
      });
    });
    _defineProperty(this, "onChangeAccessKey", e => {
      this.setState({
        auth: {
          ...this.state.auth,
          credentials: {
            ...this.state.auth.credentials,
            accessKey: e.target.value
          }
        }
      });
    });
    _defineProperty(this, "validateAccessKey", () => {
      const isValid = !!this.state.auth.credentials.accessKey;
      this.setState({
        formErrorsByField: {
          ...this.state.formErrorsByField,
          awsCredential: {
            ...this.state.formErrorsByField.awsCredential,
            accessKey: isValid ? [] : ['']
          }
        }
      });
    });
    _defineProperty(this, "onChangeSecretKey", e => {
      this.setState({
        auth: {
          ...this.state.auth,
          credentials: {
            ...this.state.auth.credentials,
            secretKey: e.target.value
          }
        }
      });
    });
    _defineProperty(this, "validateSecretKey", () => {
      const isValid = !!this.state.auth.credentials.secretKey;
      this.setState({
        formErrorsByField: {
          ...this.state.formErrorsByField,
          awsCredential: {
            ...this.state.formErrorsByField.awsCredential,
            secretKey: isValid ? [] : ['']
          }
        }
      });
    });
    _defineProperty(this, "onClickCreateNewDataSource", () => {
      if (this.isFormValid()) {
        const formValues = this.getFormValues();

        /* Remove credentials object for NoAuth */
        if (this.state.auth.type === _types__WEBPACK_IMPORTED_MODULE_5__["AuthType"].NoAuth) {
          delete formValues.auth.credentials;
        }
        /* Submit */
        this.props.handleSubmit(formValues);
      }
    });
    _defineProperty(this, "onClickTestConnection", () => {
      if (this.isFormValid()) {
        /* Submit */
        this.props.handleTestConnection(this.getFormValues());
      }
    });
    _defineProperty(this, "getFormValues", () => {
      let credentials = this.state.auth.credentials;
      const authType = this.state.auth.type;
      if (authType === _types__WEBPACK_IMPORTED_MODULE_5__["AuthType"].NoAuth) {
        credentials = {};
      } else if (authType === _types__WEBPACK_IMPORTED_MODULE_5__["AuthType"].UsernamePasswordType) {
        credentials = {
          username: this.state.auth.credentials.username,
          password: this.state.auth.credentials.password
        };
      } else if (authType === _types__WEBPACK_IMPORTED_MODULE_5__["AuthType"].SigV4) {
        credentials = {
          region: this.state.auth.credentials.region,
          accessKey: this.state.auth.credentials.accessKey,
          secretKey: this.state.auth.credentials.secretKey,
          service: this.state.auth.credentials.service || _data_source_common_data_sources__WEBPACK_IMPORTED_MODULE_4__["SigV4ServiceName"].OpenSearch
        };
      } else {
        var _credentials;
        const currentCredentials = (_credentials = credentials) !== null && _credentials !== void 0 ? _credentials : {};
        credentials = Object(_utils__WEBPACK_IMPORTED_MODULE_9__["extractRegisteredAuthTypeCredentials"])(currentCredentials, authType, this.authenticationMethodRegistery);
      }
      return {
        title: this.state.title,
        description: this.state.description,
        endpoint: this.state.endpoint,
        auth: {
          ...this.state.auth,
          credentials
        }
      };
    });
    _defineProperty(this, "handleStateChange", state => {
      this.setState(state);
    });
    _defineProperty(this, "getCredentialFormFromRegistry", authType => {
      const registeredAuthMethod = this.authenticationMethodRegistery.getAuthenticationMethod(authType);
      const authCredentialForm = registeredAuthMethod === null || registeredAuthMethod === void 0 ? void 0 : registeredAuthMethod.credentialForm;
      if (authCredentialForm !== undefined) {
        return authCredentialForm(this.state, this.handleStateChange);
      }
      return null;
    });
    /* Render methods */
    /* Render header*/
    _defineProperty(this, "renderHeader", () => {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_header__WEBPACK_IMPORTED_MODULE_6__["Header"], null);
    });
    /* Render Section header*/
    _defineProperty(this, "renderSectionHeader", (i18nId, defaultMessage) => {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], {
        grow: false
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h4", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: i18nId,
        defaultMessage: defaultMessage
      }))));
    });
    /* Render field label with Optional text*/
    _defineProperty(this, "renderFieldLabelAsOptional", (i18nId, defaultMessage) => {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: i18nId,
        defaultMessage: defaultMessage
      }), ' ', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("i", {
        style: {
          fontWeight: 'normal'
        }
      }, "-", ' ', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.createDataSource.optionalText",
        defaultMessage: "optional"
      })));
    });
    /* Render create new credentials*/
    _defineProperty(this, "renderCreateNewCredentialsForm", type => {
      switch (type) {
        case _types__WEBPACK_IMPORTED_MODULE_5__["AuthType"].NoAuth:
          return null;
        case _types__WEBPACK_IMPORTED_MODULE_5__["AuthType"].UsernamePasswordType:
          return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
            label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.username', {
              defaultMessage: 'Username'
            }),
            isInvalid: !!this.state.formErrorsByField.createCredential.username.length,
            error: this.state.formErrorsByField.createCredential.username
          }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
            placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.usernamePlaceholder', {
              defaultMessage: 'Username to connect to data source'
            }),
            isInvalid: !!this.state.formErrorsByField.createCredential.username.length,
            value: this.state.auth.credentials.username || '',
            onChange: this.onChangeUsername,
            onBlur: this.validateUsername,
            "data-test-subj": "createDataSourceFormUsernameField"
          })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
            label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.password', {
              defaultMessage: 'Password'
            }),
            isInvalid: !!this.state.formErrorsByField.createCredential.password.length,
            error: this.state.formErrorsByField.createCredential.password
          }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldPassword"], {
            isInvalid: !!this.state.formErrorsByField.createCredential.password.length,
            placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.passwordPlaceholder', {
              defaultMessage: 'Password to connect to data source'
            }),
            type: 'dual',
            value: this.state.auth.credentials.password || '',
            onChange: this.onChangePassword,
            onBlur: this.validatePassword,
            spellCheck: false,
            "data-test-subj": "createDataSourceFormPasswordField"
          })));
        case _types__WEBPACK_IMPORTED_MODULE_5__["AuthType"].SigV4:
          return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
            label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.region', {
              defaultMessage: 'Region'
            }),
            isInvalid: !!this.state.formErrorsByField.awsCredential.region.length,
            error: this.state.formErrorsByField.awsCredential.region
          }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
            placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.regionPlaceholder', {
              defaultMessage: 'AWS Region, e.g. us-west-2'
            }),
            isInvalid: !!this.state.formErrorsByField.awsCredential.region.length,
            value: this.state.auth.credentials.region || '',
            onChange: this.onChangeRegion,
            onBlur: this.validateRegion,
            "data-test-subj": "createDataSourceFormRegionField"
          })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
            label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.serviceName', {
              defaultMessage: 'Service Name'
            })
          }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSuperSelect"], {
            options: _types__WEBPACK_IMPORTED_MODULE_5__["sigV4ServiceOptions"],
            valueOfSelected: this.state.auth.credentials.service,
            onChange: value => this.onChangeSigV4ServiceName(value),
            name: "ServiceName",
            "data-test-subj": "createDataSourceFormSigV4ServiceTypeSelect"
          })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
            label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.accessKey', {
              defaultMessage: 'Access Key'
            }),
            isInvalid: !!this.state.formErrorsByField.awsCredential.accessKey.length,
            error: this.state.formErrorsByField.awsCredential.accessKey
          }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldPassword"], {
            isInvalid: !!this.state.formErrorsByField.awsCredential.accessKey.length,
            placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.accessKeyPlaceholder', {
              defaultMessage: 'AWS access key'
            }),
            type: 'dual',
            value: this.state.auth.credentials.accessKey || '',
            onChange: this.onChangeAccessKey,
            onBlur: this.validateAccessKey,
            spellCheck: false,
            "data-test-subj": "createDataSourceFormAccessKeyField"
          })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
            label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.secretKey', {
              defaultMessage: 'Secret Key'
            }),
            isInvalid: !!this.state.formErrorsByField.awsCredential.secretKey.length,
            error: this.state.formErrorsByField.awsCredential.secretKey
          }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldPassword"], {
            isInvalid: !!this.state.formErrorsByField.awsCredential.secretKey.length,
            placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.secretKeyPlaceholder', {
              defaultMessage: 'AWS secret key'
            }),
            type: 'dual',
            value: this.state.auth.credentials.secretKey || '',
            onChange: this.onChangeSecretKey,
            onBlur: this.validateSecretKey,
            spellCheck: false,
            "data-test-subj": "createDataSourceFormSecretKeyField"
          })));
        default:
          return this.getCredentialFormFromRegistry(type);
      }
    });
    _defineProperty(this, "renderContent", () => {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiPageContent"], null, this.renderHeader(), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "m"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiForm"], {
        "data-test-subj": "data-source-creation"
      }, this.renderSectionHeader('dataSourceManagement.connectToDataSource.connectionDetails', 'Connection Details'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "s"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.title', {
          defaultMessage: 'Title'
        }),
        isInvalid: !!this.state.formErrorsByField.title.length,
        error: this.state.formErrorsByField.title
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
        name: "dataSourceTitle",
        value: this.state.title || '',
        placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.titlePlaceHolder', {
          defaultMessage: 'Title'
        }),
        isInvalid: !!this.state.formErrorsByField.title.length,
        onChange: this.onChangeTitle,
        onBlur: this.validateTitle,
        "data-test-subj": "createDataSourceFormTitleField"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: this.renderFieldLabelAsOptional('dataSourceManagement.createDataSource.description', 'Description')
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
        name: "dataSourceDescription",
        value: this.state.description || '',
        placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.descriptionPlaceholder', {
          defaultMessage: 'Description of the data source'
        }),
        onChange: this.onChangeDescription,
        "data-test-subj": "createDataSourceFormDescriptionField"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.endpointURL', {
          defaultMessage: 'Endpoint URL'
        }),
        isInvalid: !!this.state.formErrorsByField.endpoint.length,
        error: this.state.formErrorsByField.endpoint
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
        name: "endpoint",
        value: this.state.endpoint || '',
        placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.endpointPlaceholder', {
          defaultMessage: 'https://connectionurl.com'
        }),
        isInvalid: !!this.state.formErrorsByField.endpoint.length,
        onChange: this.onChangeEndpoint,
        onBlur: this.validateEndpoint,
        "data-test-subj": "createDataSourceFormEndpointField"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "xl"
      }), this.renderSectionHeader('dataSourceManagement.connectToDataSource.authenticationHeader', 'Authentication Method'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "m"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.createDataSource.authenticationMethodDescription",
        defaultMessage: "Enter the authentication details to access the endpoint."
      }), this.isNoAuthOptionEnabled && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.createDataSource.authenticationMethodDescription",
        defaultMessage: " If no authentication is required, select "
      }), this.isNoAuthOptionEnabled && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("b", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.createDataSource.noAuthentication",
        defaultMessage: "No authentication"
      })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "l"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSuperSelect"], {
        options: this.authOptions,
        valueOfSelected: this.state.auth.type,
        onChange: value => this.onChangeAuthType(value),
        disabled: this.authOptions.length <= 1,
        name: "Credential",
        "data-test-subj": "createDataSourceFormAuthTypeSelect"
      })), this.renderCreateNewCredentialsForm(this.state.auth.type), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "xl"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexGroup"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
        grow: false
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], {
        type: "submit",
        fill: false,
        disabled: !this.isFormValid(),
        onClick: this.onClickTestConnection,
        "data-test-subj": "createDataSourceTestConnectionButton"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.createDataSource.testConnectionButton",
        defaultMessage: "Test connection"
      }))))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "xxl"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "xl"
      }), this.renderBottomBar());
    });
    _defineProperty(this, "renderBottomBar", () => {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiBottomBar"], {
        "data-test-subj": "datasource-create-bottomBar",
        affordForDisplacement: true
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexGroup"], {
        justifyContent: "spaceBetween",
        alignItems: "center",
        responsive: false,
        gutterSize: "s"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
        grow: false
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonEmpty"], {
        color: "ghost",
        size: "s",
        iconType: "cross",
        onClick: this.props.handleCancel,
        "aria-describedby": "aria-describedby.countOfUnsavedSettings",
        "data-test-subj": "cancelCreateDataSourceButton"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.createDataSource.cancelButtonLabel",
        defaultMessage: "Cancel"
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
        grow: false
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], {
        className: "mgtAdvancedSettingsForm__button",
        disabled: !this.isFormValid(),
        color: "secondary",
        fill: this.isFormValid(),
        size: "s",
        iconType: "check",
        onClick: this.onClickCreateNewDataSource,
        "data-test-subj": "createDataSourceButton"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.createDataSource.createButtonLabel",
        defaultMessage: "Create data source"
      })))));
    });
    this.authenticationMethodRegistery = context.services.authenticationMethodRegistery;
    const registeredAuthMethods = this.authenticationMethodRegistery.getAllAuthenticationMethods();
    const initialSelectedAuthMethod = Object(_utils__WEBPACK_IMPORTED_MODULE_9__["getDefaultAuthMethod"])(this.authenticationMethodRegistery);
    this.isNoAuthOptionEnabled = this.authenticationMethodRegistery.getAuthenticationMethod(_types__WEBPACK_IMPORTED_MODULE_5__["AuthType"].NoAuth) !== undefined;
    this.authOptions = registeredAuthMethods.map(authMethod => {
      return authMethod.credentialSourceOption;
    });
    this.state = {
      formErrorsByField: {
        ..._validation__WEBPACK_IMPORTED_MODULE_8__["defaultValidation"]
      },
      title: '',
      description: '',
      endpoint: '',
      auth: {
        type: initialSelectedAuthMethod === null || initialSelectedAuthMethod === void 0 ? void 0 : initialSelectedAuthMethod.name,
        credentials: {
          ...(initialSelectedAuthMethod === null || initialSelectedAuthMethod === void 0 ? void 0 : initialSelectedAuthMethod.credentialFormField)
        }
      }
    };
  }
  render() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, this.renderContent());
  }
}
_defineProperty(CreateDataSourceForm, "contextType", _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7__["context"]);

/***/ }),

/***/ "./public/components/create_data_source_wizard/components/create_form/index.ts":
/*!*************************************************************************************!*\
  !*** ./public/components/create_data_source_wizard/components/create_form/index.ts ***!
  \*************************************************************************************/
/*! exports provided: CreateDataSourceForm */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _create_data_source_form__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./create_data_source_form */ "./public/components/create_data_source_wizard/components/create_form/create_data_source_form.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "CreateDataSourceForm", function() { return _create_data_source_form__WEBPACK_IMPORTED_MODULE_0__["CreateDataSourceForm"]; });

/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */



/***/ }),

/***/ "./public/components/create_data_source_wizard/components/header/header.tsx":
/*!**********************************************************************************!*\
  !*** ./public/components/create_data_source_wizard/components/header/header.tsx ***!
  \**********************************************************************************/
/*! exports provided: Header */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Header", function() { return Header; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4__);
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */






const Header = () => {
  const changeTitle = Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4__["useOpenSearchDashboards"])().services.chrome.docTitle.change;
  changeTitle(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSourceHeader', {
    defaultMessage: 'Create data source connection'
  }));
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexGroup"], {
    justifyContent: "spaceBetween"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiTitle"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h1", {
    "data-test-subj": "createDataSourceHeader"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
    id: "dataSourcesManagement.createDataSourceHeader",
    defaultMessage: "Create data source connection"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
    size: "s"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
    id: "dataSourcesManagement.createDataSource.description",
    defaultMessage: "Create a new data source connection to help you retrieve data from an external OpenSearch compatible source."
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("br", null))))));
};

/***/ }),

/***/ "./public/components/create_data_source_wizard/components/header/index.ts":
/*!********************************************************************************!*\
  !*** ./public/components/create_data_source_wizard/components/header/index.ts ***!
  \********************************************************************************/
/*! exports provided: Header */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _header__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./header */ "./public/components/create_data_source_wizard/components/header/header.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Header", function() { return _header__WEBPACK_IMPORTED_MODULE_0__["Header"]; });

/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */



/***/ }),

/***/ "./public/components/create_data_source_wizard/create_data_source_wizard.tsx":
/*!***********************************************************************************!*\
  !*** ./public/components/create_data_source_wizard/create_data_source_wizard.tsx ***!
  \***********************************************************************************/
/*! exports provided: CreateDataSourceWizard, CreateDataSourceWizardWithRouter */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CreateDataSourceWizard", function() { return CreateDataSourceWizard; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CreateDataSourceWizardWithRouter", function() { return CreateDataSourceWizardWithRouter; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-router-dom */ "react-router-dom");
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_router_dom__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_use__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-use */ "../../../node_modules/react-use/lib/index.js");
/* harmony import */ var react_use__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_use__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _breadcrumbs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../breadcrumbs */ "./public/components/breadcrumbs.ts");
/* harmony import */ var _components_create_form__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./components/create_form */ "./public/components/create_data_source_wizard/components/create_form/index.ts");
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../utils */ "./public/components/utils.ts");
/* harmony import */ var _loading_mask__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../loading_mask */ "./public/components/loading_mask/index.ts");
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */










const CreateDataSourceWizard = props => {
  /* Initialization */
  const {
    savedObjects,
    setBreadcrumbs,
    http,
    notifications: {
      toasts
    }
  } = Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4__["useOpenSearchDashboards"])().services;

  /* State Variables */
  const [existingDatasourceNamesList, setExistingDatasourceNamesList] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])([]);
  const [isLoading, setIsLoading] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(false);

  /* Set breadcrumb */
  Object(react_use__WEBPACK_IMPORTED_MODULE_2__["useEffectOnce"])(() => {
    setBreadcrumbs(Object(_breadcrumbs__WEBPACK_IMPORTED_MODULE_5__["getCreateBreadcrumbs"])());
    getExistingDataSourceNames();
  });

  /* fetch datasources */
  const getExistingDataSourceNames = async () => {
    setIsLoading(true);
    try {
      const listOfDataSources = await Object(_utils__WEBPACK_IMPORTED_MODULE_7__["getDataSources"])(savedObjects.client);
      if (Array.isArray(listOfDataSources) && listOfDataSources.length) {
        setExistingDatasourceNamesList(listOfDataSources.map(datasource => {
          var _datasource$title;
          return (_datasource$title = datasource.title) === null || _datasource$title === void 0 ? void 0 : _datasource$title.toLowerCase();
        }));
      }
    } catch (e) {
      handleDisplayToastMessage({
        id: 'dataSourcesManagement.createDataSource.existingDatasourceNames',
        defaultMessage: 'Unable to fetch some resources.'
      });
      props.history.push('');
    } finally {
      setIsLoading(false);
    }
  };

  /* Handle submit - create data source*/
  const handleSubmit = async attributes => {
    setIsLoading(true);
    try {
      const version = await Object(_utils__WEBPACK_IMPORTED_MODULE_7__["fetchDataSourceVersion"])(http, attributes);
      attributes.dataSourceVersion = version.dataSourceVersion;
      await Object(_utils__WEBPACK_IMPORTED_MODULE_7__["createSingleDataSource"])(savedObjects.client, attributes);
      props.history.push('');
    } catch (e) {
      setIsLoading(false);
      handleDisplayToastMessage({
        id: 'dataSourcesManagement.createDataSource.createDataSourceFailMsg',
        defaultMessage: 'Creation of the Data Source failed with some errors.'
      });
    }
  };

  /* Handle submit - create data source*/
  const handleTestConnection = async attributes => {
    setIsLoading(true);
    try {
      await Object(_utils__WEBPACK_IMPORTED_MODULE_7__["testConnection"])(http, attributes);
      handleDisplayToastMessage({
        id: 'dataSourcesManagement.createDataSource.testConnectionSuccessMsg',
        defaultMessage: 'Connecting to the endpoint using the provided authentication method was successful.',
        success: true
      });
    } catch (e) {
      handleDisplayToastMessage({
        id: 'dataSourcesManagement.createDataSource.testConnectionFailMsg',
        defaultMessage: 'Failed Connecting to the endpoint using the provided authentication method.'
      });
    } finally {
      setIsLoading(false);
    }
  };
  const handleDisplayToastMessage = ({
    id,
    defaultMessage,
    success
  }) => {
    if (success) {
      toasts.addSuccess(_osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate(id, {
        defaultMessage
      }));
    } else {
      toasts.addDanger(_osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate(id, {
        defaultMessage
      }));
    }
  };

  /* Render the creation wizard */
  const renderContent = () => {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_components_create_form__WEBPACK_IMPORTED_MODULE_6__["CreateDataSourceForm"], {
      handleSubmit: handleSubmit,
      handleTestConnection: handleTestConnection,
      handleCancel: () => props.history.push(''),
      existingDatasourceNamesList: existingDatasourceNamesList
    }), isLoading ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_loading_mask__WEBPACK_IMPORTED_MODULE_8__["LoadingMask"], null) : null);
  };
  return renderContent();
};
const CreateDataSourceWizardWithRouter = Object(react_router_dom__WEBPACK_IMPORTED_MODULE_1__["withRouter"])(CreateDataSourceWizard);

/***/ }),

/***/ "./public/components/create_data_source_wizard/index.ts":
/*!**************************************************************!*\
  !*** ./public/components/create_data_source_wizard/index.ts ***!
  \**************************************************************/
/*! exports provided: CreateDataSourceWizardWithRouter */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _create_data_source_wizard__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./create_data_source_wizard */ "./public/components/create_data_source_wizard/create_data_source_wizard.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "CreateDataSourceWizardWithRouter", function() { return _create_data_source_wizard__WEBPACK_IMPORTED_MODULE_0__["CreateDataSourceWizardWithRouter"]; });

/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */



/***/ }),

/***/ "./public/components/data_source_table/data_source_table.tsx":
/*!*******************************************************************!*\
  !*** ./public/components/data_source_table/data_source_table.tsx ***!
  \*******************************************************************/
/*! exports provided: DataSourceTable, DataSourceTableWithRouter */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DataSourceTable", function() { return DataSourceTable; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DataSourceTableWithRouter", function() { return DataSourceTableWithRouter; });
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-router-dom */ "react-router-dom");
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_router_dom__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_use__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-use */ "../../../node_modules/react-use/lib/index.js");
/* harmony import */ var react_use__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_use__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _breadcrumbs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../breadcrumbs */ "./public/components/breadcrumbs.ts");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _create_button__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../create_button */ "./public/components/create_button/index.tsx");
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../utils */ "./public/components/utils.ts");
/* harmony import */ var _loading_mask__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../loading_mask */ "./public/components/loading_mask/index.ts");
function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */













/* Table config */
const pagination = {
  initialPageSize: 10,
  pageSizeOptions: [5, 10, 25, 50]
};
const sorting = {
  sort: {
    field: 'title',
    direction: 'asc'
  }
};
const DataSourceTable = ({
  history
}) => {
  const {
    chrome,
    setBreadcrumbs,
    savedObjects,
    notifications: {
      toasts
    }
  } = Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7__["useOpenSearchDashboards"])().services;

  /* Component state variables */
  const [dataSources, setDataSources] = Object(react__WEBPACK_IMPORTED_MODULE_1__["useState"])([]);
  const [selectedDataSources, setSelectedDataSources] = Object(react__WEBPACK_IMPORTED_MODULE_1__["useState"])([]);
  const [isLoading, setIsLoading] = react__WEBPACK_IMPORTED_MODULE_1___default.a.useState(false);
  const [isDeleting, setIsDeleting] = react__WEBPACK_IMPORTED_MODULE_1___default.a.useState(false);
  const [confirmDeleteVisible, setConfirmDeleteVisible] = react__WEBPACK_IMPORTED_MODULE_1___default.a.useState(false);

  /* useEffectOnce hook to avoid these methods called multiple times when state is updated. */
  Object(react_use__WEBPACK_IMPORTED_MODULE_3__["useEffectOnce"])(() => {
    /* Update breadcrumb*/
    setBreadcrumbs(Object(_breadcrumbs__WEBPACK_IMPORTED_MODULE_6__["getListBreadcrumbs"])());

    /* Browser - Page Title */
    chrome.docTitle.change(_osd_i18n__WEBPACK_IMPORTED_MODULE_4__["i18n"].translate('dataSourcesManagement.dataSourcesTable.dataSourcesTitle', {
      defaultMessage: 'Data Sources'
    }));

    /* fetch data sources*/
    fetchDataSources();
  });
  const fetchDataSources = () => {
    setIsLoading(true);
    Object(_utils__WEBPACK_IMPORTED_MODULE_9__["getDataSources"])(savedObjects.client).then(response => {
      setDataSources(response);
    }).catch(() => {
      setDataSources([]);
      handleDisplayToastMessage({
        id: 'dataSourcesManagement.dataSourceListing.fetchDataSourceFailMsg',
        defaultMessage: 'Error occurred while fetching the records for Data sources.'
      });
    }).finally(() => {
      setIsLoading(false);
    });
  };

  /* Table search config */
  const renderDeleteButton = () => {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiButton"], {
      color: "danger",
      onClick: () => {
        setConfirmDeleteVisible(true);
      },
      "data-test-subj": "deleteDataSourceConnections",
      disabled: selectedDataSources.length === 0
    }, "Delete ", selectedDataSources.length || '', " ", selectedDataSources.length ? 'connection' : '', selectedDataSources.length >= 2 ? 's' : '');
  };
  const renderToolsRight = () => {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], {
      key: "delete",
      grow: false
    }, renderDeleteButton());
  };
  const search = {
    toolsRight: renderToolsRight(),
    box: {
      incremental: true,
      schema: {
        fields: {
          title: {
            type: 'string'
          }
        }
      }
    }
  };

  /* Table columns */
  const columns = [{
    field: 'title',
    name: 'Title',
    render: (name, index) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiButtonEmpty"], _extends({
      size: "xs"
    }, Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7__["reactRouterNavigate"])(history, `${index.id}`)), name)),
    dataType: 'string',
    sortable: ({
      title
    }) => title
  }, {
    field: 'description',
    name: 'Description',
    truncateText: true,
    mobileOptions: {
      show: false
    },
    dataType: 'string',
    sortable: ({
      description
    }) => description
  }];

  /* render delete modal*/
  const tableRenderDeleteModal = () => {
    return confirmDeleteVisible ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiConfirmModal"], {
      title: _osd_i18n__WEBPACK_IMPORTED_MODULE_4__["i18n"].translate('dataSourcesManagement.dataSourcesTable.multiDeleteTitle', {
        defaultMessage: 'Delete data source connection(s)'
      }),
      onCancel: () => {
        setConfirmDeleteVisible(false);
      },
      onConfirm: () => {
        setConfirmDeleteVisible(false);
        onClickDelete();
      },
      cancelButtonText: _osd_i18n__WEBPACK_IMPORTED_MODULE_4__["i18n"].translate('dataSourcesManagement.dataSourcesTable.cancel', {
        defaultMessage: 'Cancel'
      }),
      confirmButtonText: _osd_i18n__WEBPACK_IMPORTED_MODULE_4__["i18n"].translate('dataSourcesManagement.dataSourcesTable.delete', {
        defaultMessage: 'Delete'
      }),
      buttonColor: "danger",
      defaultFocusedButton: "confirm"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_5__["FormattedMessage"], {
      id: "dataSourcesManagement.dataSourcesTable.deleteDescription",
      defaultMessage: "This action will delete the selected data source connections"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_5__["FormattedMessage"], {
      id: "dataSourcesManagement.dataSourcesTable.deleteConfirmation",
      defaultMessage: "Any objects created using data from these sources, including Index Patterns, Visualizations, and Observability Panels, will be impacted."
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_5__["FormattedMessage"], {
      id: "dataSourcesManagement.dataSourcesTable.deleteWarning",
      defaultMessage: "This action cannot be undone."
    }))) : null;
  };

  /* Delete selected data sources*/
  const onClickDelete = () => {
    setIsDeleting(true);
    Object(_utils__WEBPACK_IMPORTED_MODULE_9__["deleteMultipleDataSources"])(savedObjects.client, selectedDataSources).then(() => {
      setSelectedDataSources([]);
      // Fetch data sources
      fetchDataSources();
      setConfirmDeleteVisible(false);
    }).catch(() => {
      handleDisplayToastMessage({
        id: 'dataSourcesManagement.dataSourceListing.deleteDataSourceFailMsg',
        defaultMessage: 'Error occurred while deleting selected records for Data sources. Please try it again'
      });
    }).finally(() => {
      setIsDeleting(false);
    });
  };

  /* Table selection handlers */
  const onSelectionChange = selected => {
    setSelectedDataSources(selected);
  };
  const selection = {
    onSelectionChange
  };

  /* Toast Handlers */

  const handleDisplayToastMessage = ({
    id,
    defaultMessage
  }) => {
    toasts.addDanger(_osd_i18n__WEBPACK_IMPORTED_MODULE_4__["i18n"].translate(id, {
      defaultMessage
    }));
  };

  /* Render Ui elements*/
  /* Create Data Source button */
  const createButton = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_create_button__WEBPACK_IMPORTED_MODULE_8__["CreateButton"], {
    history: history,
    dataTestSubj: "createDataSourceButton"
  });
  const createButtonEmptyState = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_create_button__WEBPACK_IMPORTED_MODULE_8__["CreateButton"], {
    history: history,
    isEmptyState: true,
    dataTestSubj: "createDataSourceButtonEmptyState"
  });

  /* Render header*/
  const renderHeader = () => {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexGroup"], {
      justifyContent: "spaceBetween"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], {
      grow: false
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiTitle"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_5__["FormattedMessage"], {
      id: "dataSourcesManagement.dataSourcesTable.title",
      defaultMessage: "Data Sources"
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiSpacer"], {
      size: "s"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiText"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_5__["FormattedMessage"], {
      id: "dataSourcesManagement.dataSourcesTable.description",
      defaultMessage: "Create and manage data source connections to help you retrieve data from multiple OpenSearch compatible sources."
    })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], {
      grow: false
    }, createButton));
  };

  /* Render table */
  const renderTableContent = () => {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiInMemoryTable"], {
      allowNeutralSort: false,
      itemId: "id",
      isSelectable: true,
      selection: selection,
      items: dataSources,
      columns: columns,
      pagination: pagination,
      sorting: sorting,
      search: search,
      loading: isLoading
    }));
  };
  const renderEmptyState = () => {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiSpacer"], {
      size: "l"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiPanel"], {
      hasBorder: false,
      hasShadow: false,
      style: {
        textAlign: 'center'
      },
      "data-test-subj": "datasourceTableEmptyState"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiText"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_5__["FormattedMessage"], {
      id: "dataSourcesManagement.dataSourcesTable.noData",
      defaultMessage: "No Data Source Connections have been created yet."
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiSpacer"], null), createButtonEmptyState), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiSpacer"], {
      size: "l"
    }));
  };
  const renderContent = () => {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiPageContent"], {
      "data-test-subj": "dataSourceTable",
      role: "region",
      "aria-label": _osd_i18n__WEBPACK_IMPORTED_MODULE_4__["i18n"].translate('dataSourcesManagement.createDataSourcesLiveRegionAriaLabel', {
        defaultMessage: 'Data Sources'
      })
    }, renderHeader(), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiSpacer"], null), tableRenderDeleteModal(), !isLoading && (!dataSources || !dataSources.length) ? renderEmptyState() : renderTableContent()), isDeleting ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_loading_mask__WEBPACK_IMPORTED_MODULE_10__["LoadingMask"], null) : null);
  };
  return renderContent();
};
const DataSourceTableWithRouter = Object(react_router_dom__WEBPACK_IMPORTED_MODULE_2__["withRouter"])(DataSourceTable);

/***/ }),

/***/ "./public/components/data_source_table/index.ts":
/*!******************************************************!*\
  !*** ./public/components/data_source_table/index.ts ***!
  \******************************************************/
/*! exports provided: DataSourceTableWithRouter */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _data_source_table__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./data_source_table */ "./public/components/data_source_table/data_source_table.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "DataSourceTableWithRouter", function() { return _data_source_table__WEBPACK_IMPORTED_MODULE_0__["DataSourceTableWithRouter"]; });

/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */



/***/ }),

/***/ "./public/components/edit_data_source/components/edit_form/edit_data_source_form.tsx":
/*!*******************************************************************************************!*\
  !*** ./public/components/edit_data_source/components/edit_form/edit_data_source_form.tsx ***!
  \*******************************************************************************************/
/*! exports provided: EditDataSourceForm */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EditDataSourceForm", function() { return EditDataSourceForm; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var fast_deep_equal__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! fast-deep-equal */ "../../../node_modules/fast-deep-equal/index.js");
/* harmony import */ var fast_deep_equal__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(fast_deep_equal__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _header__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../header */ "./public/components/edit_data_source/components/header/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../types */ "./public/types.ts");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _validation__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../validation */ "./public/components/validation/index.ts");
/* harmony import */ var _update_password_modal__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../update_password_modal */ "./public/components/edit_data_source/components/update_password_modal/index.ts");
/* harmony import */ var _update_aws_credential_modal__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../update_aws_credential_modal */ "./public/components/edit_data_source/components/update_aws_credential_modal/index.ts");
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../utils */ "./public/components/utils.ts");
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */













class EditDataSourceForm extends react__WEBPACK_IMPORTED_MODULE_0___default.a.Component {
  constructor(props, context) {
    super(props, context);
    _defineProperty(this, "context", void 0);
    _defineProperty(this, "maskedPassword", '********');
    _defineProperty(this, "authOptions", []);
    _defineProperty(this, "authenticationMethodRegistery", void 0);
    _defineProperty(this, "resetFormValues", () => {
      this.setFormValuesForEditMode();
      this.setState({
        showUpdateOptions: false
      });
    });
    /* Validations */
    _defineProperty(this, "isFormValid", () => {
      return Object(_validation__WEBPACK_IMPORTED_MODULE_8__["performDataSourceFormValidation"])(this.state, this.props.existingDatasourceNamesList, this.props.existingDataSource.title, this.authenticationMethodRegistery);
    });
    /* Events */
    _defineProperty(this, "onChangeTitle", e => {
      this.setState({
        title: e.target.value
      });
    });
    _defineProperty(this, "validateTitle", () => {
      const isValid = Object(_validation__WEBPACK_IMPORTED_MODULE_8__["isTitleValid"])(this.state.title, this.props.existingDatasourceNamesList, this.props.existingDataSource.title);
      this.setState({
        formErrorsByField: {
          ...this.state.formErrorsByField,
          title: isValid.valid ? [] : [isValid.error]
        }
      });
    });
    _defineProperty(this, "onChangeAuthType", authType => {
      /* If the selected authentication type matches, utilize the existing data source's credentials directly.*/
      const credentials = this.props.existingDataSource && authType === this.props.existingDataSource.auth.type ? this.props.existingDataSource.auth.credentials : this.state.auth.credentials;
      const registeredAuthCredentials = Object(_utils__WEBPACK_IMPORTED_MODULE_11__["extractRegisteredAuthTypeCredentials"])(credentials !== null && credentials !== void 0 ? credentials : {}, authType, this.authenticationMethodRegistery);
      this.setState({
        auth: {
          ...this.state.auth,
          type: authType,
          credentials: {
            ...registeredAuthCredentials
          }
        }
      }, () => {
        this.onChangeFormValues();
      });
    });
    _defineProperty(this, "onChangeDescription", e => {
      this.setState({
        description: e.target.value
      });
    });
    _defineProperty(this, "onChangeUsername", e => {
      this.setState({
        auth: {
          ...this.state.auth,
          credentials: {
            ...this.state.auth.credentials,
            username: e.target.value
          }
        }
      });
    });
    _defineProperty(this, "validateUsername", () => {
      var _this$state$auth$cred;
      const isValid = !!((_this$state$auth$cred = this.state.auth.credentials.username) !== null && _this$state$auth$cred !== void 0 && _this$state$auth$cred.trim().length);
      this.setState({
        formErrorsByField: {
          ...this.state.formErrorsByField,
          createCredential: {
            ...this.state.formErrorsByField.createCredential,
            username: isValid ? [] : ['']
          }
        }
      });
    });
    _defineProperty(this, "validatePassword", () => {
      const isValid = !!this.state.auth.credentials.password;
      this.setState({
        formErrorsByField: {
          ...this.state.formErrorsByField,
          createCredential: {
            ...this.state.formErrorsByField.createCredential,
            password: isValid ? [] : ['']
          }
        }
      });
    });
    _defineProperty(this, "onChangePassword", e => {
      this.setState({
        auth: {
          ...this.state.auth,
          credentials: {
            ...this.state.auth.credentials,
            password: e.target.value
          }
        }
      });
    });
    _defineProperty(this, "onChangeSigV4ServiceName", service => {
      this.setState({
        auth: {
          ...this.state.auth,
          credentials: {
            ...this.state.auth.credentials,
            service
          }
        }
      });
    });
    _defineProperty(this, "onChangeRegion", e => {
      this.setState({
        auth: {
          ...this.state.auth,
          credentials: {
            ...this.state.auth.credentials,
            region: e.target.value
          }
        }
      });
    });
    _defineProperty(this, "validateRegion", () => {
      var _this$state$auth$cred2;
      const isValid = !!((_this$state$auth$cred2 = this.state.auth.credentials.region) !== null && _this$state$auth$cred2 !== void 0 && _this$state$auth$cred2.trim().length);
      this.setState({
        formErrorsByField: {
          ...this.state.formErrorsByField,
          awsCredential: {
            ...this.state.formErrorsByField.awsCredential,
            region: isValid ? [] : ['']
          }
        }
      });
    });
    _defineProperty(this, "onChangeAccessKey", e => {
      this.setState({
        auth: {
          ...this.state.auth,
          credentials: {
            ...this.state.auth.credentials,
            accessKey: e.target.value
          }
        }
      });
    });
    _defineProperty(this, "validateAccessKey", () => {
      var _this$state$auth$cred3;
      const isValid = !!((_this$state$auth$cred3 = this.state.auth.credentials) !== null && _this$state$auth$cred3 !== void 0 && _this$state$auth$cred3.accessKey);
      this.setState({
        formErrorsByField: {
          ...this.state.formErrorsByField,
          awsCredential: {
            ...this.state.formErrorsByField.awsCredential,
            accessKey: isValid ? [] : ['']
          }
        }
      });
    });
    _defineProperty(this, "onChangeSecretKey", e => {
      this.setState({
        auth: {
          ...this.state.auth,
          credentials: {
            ...this.state.auth.credentials,
            secretKey: e.target.value
          }
        }
      });
    });
    _defineProperty(this, "validateSecretKey", () => {
      var _this$state$auth$cred4;
      const isValid = !!((_this$state$auth$cred4 = this.state.auth.credentials) !== null && _this$state$auth$cred4 !== void 0 && _this$state$auth$cred4.secretKey);
      this.setState({
        formErrorsByField: {
          ...this.state.formErrorsByField,
          awsCredential: {
            ...this.state.formErrorsByField.awsCredential,
            secretKey: isValid ? [] : ['']
          }
        }
      });
    });
    _defineProperty(this, "onClickUpdateDataSource", async () => {
      var _formValues$auth$cred, _formValues$auth$cred2, _formValues$auth$cred5, _formValues$auth$cred6, _formValues$auth$cred7, _formValues$auth$cred8, _this$state$auth$cred5;
      if (this.isFormValid()) {
        // update data source endpoint is currently not supported/allowed
        const formValues = {
          title: this.state.title,
          description: this.state.description,
          auth: this.state.auth
        };
        switch (this.state.auth.type) {
          case _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].NoAuth:
            delete formValues.auth.credentials;
            break;
          case _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].SigV4:
            (_formValues$auth$cred = formValues.auth.credentials) === null || _formValues$auth$cred === void 0 || delete _formValues$auth$cred.username;
            (_formValues$auth$cred2 = formValues.auth.credentials) === null || _formValues$auth$cred2 === void 0 || delete _formValues$auth$cred2.password;
            /* Remove access key and secret key if previously & currently SigV4 auth method is selected*/
            if (this.props.existingDataSource.auth.type === this.state.auth.type) {
              var _formValues$auth$cred3, _formValues$auth$cred4;
              (_formValues$auth$cred3 = formValues.auth.credentials) === null || _formValues$auth$cred3 === void 0 || delete _formValues$auth$cred3.accessKey;
              (_formValues$auth$cred4 = formValues.auth.credentials) === null || _formValues$auth$cred4 === void 0 || delete _formValues$auth$cred4.secretKey;
            }
            break;
          case _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].UsernamePasswordType:
            (_formValues$auth$cred5 = formValues.auth.credentials) === null || _formValues$auth$cred5 === void 0 || delete _formValues$auth$cred5.accessKey;
            (_formValues$auth$cred6 = formValues.auth.credentials) === null || _formValues$auth$cred6 === void 0 || delete _formValues$auth$cred6.secretKey;
            (_formValues$auth$cred7 = formValues.auth.credentials) === null || _formValues$auth$cred7 === void 0 || delete _formValues$auth$cred7.region;
            /* Remove password if previously & currently username & password auth method is selected*/
            if (this.props.existingDataSource.auth.type === this.state.auth.type) (_formValues$auth$cred8 = formValues.auth.credentials) === null || _formValues$auth$cred8 === void 0 || delete _formValues$auth$cred8.password;
            break;
          default:
            const currentCredentials = (_this$state$auth$cred5 = this.state.auth.credentials) !== null && _this$state$auth$cred5 !== void 0 ? _this$state$auth$cred5 : {};
            formValues.auth.credentials = Object(_utils__WEBPACK_IMPORTED_MODULE_11__["extractRegisteredAuthTypeCredentials"])(currentCredentials, this.state.auth.type, this.authenticationMethodRegistery);
            break;
        }

        /* Submit */
        this.setState({
          isLoading: true
        });
        try {
          await this.props.handleSubmit(formValues);
          this.setState({
            showUpdateOptions: false
          });
          this.setFormValuesForEditMode();
        } catch (e) {
          this.props.displayToastMessage({
            id: 'dataSourcesManagement.editDataSource.editDataSourceFailMsg',
            defaultMessage: 'Updating the Data Source failed with some errors.'
          });
        } finally {
          this.setState({
            isLoading: false
          });
        }
      }
    });
    _defineProperty(this, "onClickDeleteDataSource", async () => {
      if (this.props.onDeleteDataSource) {
        await this.props.onDeleteDataSource();
      }
    });
    _defineProperty(this, "setDefaultDataSource", async () => {
      if (this.props.onSetDefaultDataSource) {
        await this.props.onSetDefaultDataSource();
      }
    });
    _defineProperty(this, "onClickTestConnection", async () => {
      var _this$state$auth$cred6, _this$state$auth$cred7, _this$state$auth$cred8, _this$state$auth$cred9, _this$state$auth$cred10, _this$state$auth$cred11, _this$state$auth$cred12;
      this.setState({
        isLoading: true
      });
      const isNewCredential = !!(this.state.auth.type !== this.props.existingDataSource.auth.type);
      let credentials = this.state.auth.credentials;
      switch (this.state.auth.type) {
        case _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].UsernamePasswordType:
          credentials = {
            username: (_this$state$auth$cred6 = this.state.auth.credentials) === null || _this$state$auth$cred6 === void 0 ? void 0 : _this$state$auth$cred6.username,
            password: isNewCredential ? (_this$state$auth$cred7 = this.state.auth.credentials) === null || _this$state$auth$cred7 === void 0 ? void 0 : _this$state$auth$cred7.password : ''
          };
          break;
        case _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].SigV4:
          credentials = {
            service: (_this$state$auth$cred8 = this.state.auth.credentials) === null || _this$state$auth$cred8 === void 0 ? void 0 : _this$state$auth$cred8.service,
            region: (_this$state$auth$cred9 = this.state.auth.credentials) === null || _this$state$auth$cred9 === void 0 ? void 0 : _this$state$auth$cred9.region,
            accessKey: isNewCredential ? (_this$state$auth$cred10 = this.state.auth.credentials) === null || _this$state$auth$cred10 === void 0 ? void 0 : _this$state$auth$cred10.accessKey : '',
            secretKey: isNewCredential ? (_this$state$auth$cred11 = this.state.auth.credentials) === null || _this$state$auth$cred11 === void 0 ? void 0 : _this$state$auth$cred11.secretKey : ''
          };
          break;
        case _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].NoAuth:
          credentials = undefined;
          break;
        default:
          const currentCredentials = (_this$state$auth$cred12 = this.state.auth.credentials) !== null && _this$state$auth$cred12 !== void 0 ? _this$state$auth$cred12 : {};
          credentials = Object(_utils__WEBPACK_IMPORTED_MODULE_11__["extractRegisteredAuthTypeCredentials"])(currentCredentials, this.state.auth.type, this.authenticationMethodRegistery);
          break;
      }
      const formValues = {
        title: this.state.title,
        description: this.state.description,
        endpoint: this.state.endpoint,
        auth: {
          ...this.state.auth,
          credentials
        }
      };
      try {
        await this.props.handleTestConnection(formValues);
        this.props.displayToastMessage({
          id: 'dataSourcesManagement.editDataSource.testConnectionSuccessMsg',
          defaultMessage: 'Connecting to the endpoint using the provided authentication method was successful.',
          success: true
        });
      } catch (e) {
        this.props.displayToastMessage({
          id: 'dataSourcesManagement.editDataSource.testConnectionFailMsg',
          defaultMessage: 'Failed Connecting to the endpoint using the provided authentication method.'
        });
      } finally {
        this.setState({
          isLoading: false
        });
      }
    });
    _defineProperty(this, "onChangeFormValues", () => {
      setTimeout(() => {
        this.didFormValuesChange();
      }, 0);
    });
    /* Create new credentials*/
    _defineProperty(this, "onClickUpdatePassword", () => {
      this.setState({
        showUpdatePasswordModal: true
      });
    });
    _defineProperty(this, "onClickUpdateAwsCredential", () => {
      this.setState({
        showUpdateAwsCredentialModal: true
      });
    });
    /* Update password */
    _defineProperty(this, "updatePassword", async password => {
      const {
        title,
        description,
        auth
      } = this.props.existingDataSource;
      const updateAttributes = {
        title,
        description,
        endpoint: undefined,
        auth: {
          type: auth.type,
          credentials: {
            username: auth.credentials ? auth.credentials.username : '',
            password
          }
        }
      };
      this.closePasswordModal();
      try {
        await this.props.handleSubmit(updateAttributes);
        this.props.displayToastMessage({
          id: 'dataSourcesManagement.editDataSource.updatePasswordSuccessMsg',
          defaultMessage: 'Password updated successfully.',
          success: true
        });
      } catch (e) {
        this.props.displayToastMessage({
          id: 'dataSourcesManagement.editDataSource.updatePasswordFailMsg',
          defaultMessage: 'Updating the stored password failed with some errors.'
        });
      }
    });
    /* Update aws credential */
    _defineProperty(this, "updateAwsCredential", async (accessKey, secretKey) => {
      const {
        title,
        description,
        auth
      } = this.props.existingDataSource;
      const updateAttributes = {
        title,
        description,
        endpoint: undefined,
        auth: {
          type: auth.type,
          credentials: {
            region: auth.credentials ? auth.credentials.region : '',
            accessKey,
            secretKey
          }
        }
      };
      this.closeAwsCredentialModal();
      try {
        await this.props.handleSubmit(updateAttributes);
        this.props.displayToastMessage({
          id: 'dataSourcesManagement.editDataSource.updatePasswordSuccessMsg',
          defaultMessage: 'Password updated successfully.',
          success: true
        });
      } catch (e) {
        this.props.displayToastMessage({
          id: 'dataSourcesManagement.editDataSource.updatePasswordFailMsg',
          defaultMessage: 'Updating the stored password failed with some errors.'
        });
      }
    });
    _defineProperty(this, "handleStateChange", state => {
      this.setState(state);
    });
    _defineProperty(this, "getCredentialFormFromRegistry", authType => {
      const registeredAuthMethod = this.authenticationMethodRegistery.getAuthenticationMethod(authType);
      const authCredentialForm = registeredAuthMethod === null || registeredAuthMethod === void 0 ? void 0 : registeredAuthMethod.credentialForm;
      if (authCredentialForm !== undefined) {
        return authCredentialForm(this.state, this.handleStateChange);
      }
      return null;
    });
    /* Render methods */
    /* Render modal for new credential */
    _defineProperty(this, "closePasswordModal", () => {
      this.setState({
        showUpdatePasswordModal: false
      });
    });
    _defineProperty(this, "closeAwsCredentialModal", () => {
      this.setState({
        showUpdateAwsCredentialModal: false
      });
    });
    _defineProperty(this, "renderUpdatePasswordModal", () => {
      var _this$state$auth;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], {
        onClick: this.onClickUpdatePassword,
        "data-test-subj": "editDatasourceUpdatePasswordBtn"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.editDataSource.updateStoredPassword",
        defaultMessage: "Update stored password"
      })), this.state.showUpdatePasswordModal ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_update_password_modal__WEBPACK_IMPORTED_MODULE_9__["UpdatePasswordModal"], {
        username: ((_this$state$auth = this.state.auth) === null || _this$state$auth === void 0 || (_this$state$auth = _this$state$auth.credentials) === null || _this$state$auth === void 0 ? void 0 : _this$state$auth.username) || '',
        handleUpdatePassword: this.updatePassword,
        closeUpdatePasswordModal: this.closePasswordModal
      }) : null);
    });
    _defineProperty(this, "renderUpdateAwsCredentialModal", () => {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], {
        onClick: this.onClickUpdateAwsCredential,
        "data-test-subj": "editDatasourceUpdateAwsCredentialBtn"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.editDataSource.updateStoredAwsCredential",
        defaultMessage: "Update stored AWS credential"
      })), this.state.showUpdateAwsCredentialModal ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_update_aws_credential_modal__WEBPACK_IMPORTED_MODULE_10__["UpdateAwsCredentialModal"], {
        region: this.state.auth.credentials.region,
        service: this.state.auth.credentials.service,
        handleUpdateAwsCredential: this.updateAwsCredential,
        closeUpdateAwsCredentialModal: this.closeAwsCredentialModal
      }) : null);
    });
    /* Render header*/
    _defineProperty(this, "renderHeader", () => {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_header__WEBPACK_IMPORTED_MODULE_5__["Header"], {
        showDeleteIcon: true,
        isFormValid: this.isFormValid(),
        onClickDeleteIcon: this.onClickDeleteDataSource,
        dataSourceName: this.props.existingDataSource.title,
        onClickTestConnection: this.onClickTestConnection,
        onClickSetDefault: this.setDefaultDataSource,
        isDefault: this.props.isDefault
      });
    });
    /* Render field label with Optional text*/
    _defineProperty(this, "renderFieldLabelAsOptional", (i18nId, defaultMessage) => {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: i18nId,
        defaultMessage: defaultMessage
      }), ' ', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("i", {
        style: {
          fontWeight: 'normal'
        }
      }, "-", ' ', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.editDataSource.optionalText",
        defaultMessage: "optional"
      })));
    });
    /* Render Connection Details Panel */
    _defineProperty(this, "renderConnectionDetailsSection", () => {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiPanel"], {
        paddingSize: "m"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], {
        size: "m"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h3", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.editDataSource.connectionDetailsText",
        defaultMessage: "Connection Details"
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiHorizontalRule"], {
        margin: "m"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiDescribedFormGroup"], {
        title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h4", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
          id: "dataSourcesManagement.editDataSource.objectDetailsText",
          defaultMessage: "Object Details"
        })),
        description: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
          id: "dataSourcesManagement.editDataSource.objectDetailsDescription",
          defaultMessage: "This connection information is used for reference in tables and when adding to a data source connection"
        }))
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.title', {
          defaultMessage: 'Title'
        }),
        isInvalid: !!this.state.formErrorsByField.title.length,
        error: this.state.formErrorsByField.title,
        "data-test-subj": "editDataSourceTitleFormRow"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
        name: "dataSourceTitle",
        value: this.state.title || '',
        placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.titlePlaceHolder', {
          defaultMessage: 'Title'
        }),
        isInvalid: !!this.state.formErrorsByField.title.length,
        onChange: this.onChangeTitle,
        onBlur: this.validateTitle
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: this.renderFieldLabelAsOptional('dataSourceManagement.editDataSource.description', 'Description'),
        "data-test-subj": "editDataSourceDescriptionFormRow"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
        name: "dataSourceDescription",
        value: this.state.description || '',
        placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.descriptionPlaceholder', {
          defaultMessage: 'Description of the data source'
        }),
        onChange: this.onChangeDescription
      }))));
    });
    /* Render Connection Details Panel */
    _defineProperty(this, "renderEndpointSection", () => {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiPanel"], {
        paddingSize: "m"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], {
        size: "m"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h3", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.editDataSource.endpointTitle",
        defaultMessage: "Endpoint"
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiHorizontalRule"], {
        margin: "m"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        fullWidth: true,
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.endpointURL', {
          defaultMessage: 'Endpoint URL'
        })
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
        name: "endpoint",
        value: this.props.existingDataSource.endpoint,
        disabled: true,
        fullWidth: true,
        "aria-disabled": true,
        "data-test-subj": "editDatasourceEndpointField"
      })));
    });
    /* Render Connection Details Panel */
    _defineProperty(this, "renderAuthenticationSection", () => {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiPanel"], {
        paddingSize: "m"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], {
        size: "m"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h3", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.editDataSource.authenticationTitle",
        defaultMessage: "Authentication"
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiHorizontalRule"], {
        margin: "m"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiDescribedFormGroup"], {
        title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h4", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
          id: "dataSourcesManagement.editDataSource.authenticationMethod",
          defaultMessage: "Authentication Method"
        }))
      }, this.renderCredentialsSection()));
    });
    /* Render Credentials Existing & new */
    _defineProperty(this, "renderCredentialsSection", () => {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.credential', {
          defaultMessage: 'Credential'
        })
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSuperSelect"], {
        options: this.authOptions,
        valueOfSelected: this.state.auth.type,
        onChange: value => this.onChangeAuthType(value),
        disabled: this.authOptions.length <= 1,
        name: "Credential",
        "data-test-subj": "editDataSourceSelectAuthType"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], null), this.renderSelectedAuthType(this.state.auth.type));
    });
    _defineProperty(this, "renderSelectedAuthType", type => {
      switch (type) {
        case _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].NoAuth:
          return null;
        case _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].UsernamePasswordType:
          return this.renderUsernamePasswordFields();
        case _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].SigV4:
          return this.renderSigV4ContentFields();
        default:
          return this.getCredentialFormFromRegistry(type);
      }
    });
    _defineProperty(this, "renderSigV4ContentFields", () => {
      var _this$state$auth$cred13, _this$state$auth$cred14, _this$state$auth$cred15, _this$state$auth$cred16;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.region', {
          defaultMessage: 'Region'
        }),
        isInvalid: !!this.state.formErrorsByField.awsCredential.region.length,
        error: this.state.formErrorsByField.awsCredential.region
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
        placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.regionPlaceholder', {
          defaultMessage: 'AWS Region, e.g. us-west-2'
        }),
        isInvalid: !!this.state.formErrorsByField.awsCredential.region.length,
        value: ((_this$state$auth$cred13 = this.state.auth.credentials) === null || _this$state$auth$cred13 === void 0 ? void 0 : _this$state$auth$cred13.region) || '',
        onChange: this.onChangeRegion,
        onBlur: this.validateRegion,
        "data-test-subj": "editDataSourceFormRegionField"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.serviceName', {
          defaultMessage: 'Service Name'
        })
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSuperSelect"], {
        options: _types__WEBPACK_IMPORTED_MODULE_6__["sigV4ServiceOptions"],
        valueOfSelected: (_this$state$auth$cred14 = this.state.auth.credentials) === null || _this$state$auth$cred14 === void 0 ? void 0 : _this$state$auth$cred14.service,
        onChange: value => this.onChangeSigV4ServiceName(value),
        name: "ServiceName",
        "data-test-subj": "editDataSourceFormSigV4ServiceTypeSelect"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.accessKey', {
          defaultMessage: 'Access Key'
        }),
        isInvalid: !!this.state.formErrorsByField.awsCredential.accessKey.length,
        error: this.state.formErrorsByField.awsCredential.accessKey
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldPassword"], {
        isInvalid: !!this.state.formErrorsByField.awsCredential.accessKey.length,
        placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.accessKeyPlaceholder', {
          defaultMessage: 'AWS access key'
        }),
        type: 'dual',
        value: this.props.existingDataSource.auth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].SigV4 ? this.maskedPassword : (_this$state$auth$cred15 = this.state.auth.credentials) === null || _this$state$auth$cred15 === void 0 ? void 0 : _this$state$auth$cred15.accessKey,
        onChange: this.onChangeAccessKey,
        onBlur: this.validateAccessKey,
        spellCheck: false,
        disabled: this.props.existingDataSource.auth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].SigV4,
        "data-test-subj": "editDataSourceFormAccessKeyField"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.secretKey', {
          defaultMessage: 'Secret Key'
        }),
        isInvalid: !!this.state.formErrorsByField.awsCredential.secretKey.length,
        error: this.state.formErrorsByField.awsCredential.secretKey
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldPassword"], {
        isInvalid: !!this.state.formErrorsByField.awsCredential.secretKey.length,
        placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.secretKeyPlaceholder', {
          defaultMessage: 'AWS secret key'
        }),
        type: 'dual',
        value: this.props.existingDataSource.auth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].SigV4 ? this.maskedPassword : (_this$state$auth$cred16 = this.state.auth.credentials) === null || _this$state$auth$cred16 === void 0 ? void 0 : _this$state$auth$cred16.secretKey,
        onChange: this.onChangeSecretKey,
        onBlur: this.validateSecretKey,
        spellCheck: false,
        disabled: this.props.existingDataSource.auth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].SigV4,
        "data-test-subj": "editDataSourceFormSecretKeyField"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], null), this.props.existingDataSource.auth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].SigV4 ? this.renderUpdateAwsCredentialModal() : null);
    });
    _defineProperty(this, "renderUsernamePasswordFields", () => {
      var _this$state$formError, _this$state$auth$cred17, _this$state$formError2, _this$state$formError3, _this$state$auth$cred18, _this$state$formError4;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.username', {
          defaultMessage: 'Username'
        }),
        isInvalid: !!((_this$state$formError = this.state.formErrorsByField.createCredential) !== null && _this$state$formError !== void 0 && (_this$state$formError = _this$state$formError.username) !== null && _this$state$formError !== void 0 && _this$state$formError.length),
        "data-test-subj": "editDatasourceUsernameFormRow"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
        name: "datasourceUsername",
        placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.usernamePlaceholder', {
          defaultMessage: 'Username to connect to data source'
        }),
        value: ((_this$state$auth$cred17 = this.state.auth.credentials) === null || _this$state$auth$cred17 === void 0 ? void 0 : _this$state$auth$cred17.username) || '',
        isInvalid: !!((_this$state$formError2 = this.state.formErrorsByField.createCredential) !== null && _this$state$formError2 !== void 0 && (_this$state$formError2 = _this$state$formError2.username) !== null && _this$state$formError2 !== void 0 && _this$state$formError2.length),
        onChange: this.onChangeUsername,
        onBlur: this.validateUsername
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.password', {
          defaultMessage: 'Password'
        }),
        isInvalid: !!((_this$state$formError3 = this.state.formErrorsByField.createCredential) !== null && _this$state$formError3 !== void 0 && (_this$state$formError3 = _this$state$formError3.password) !== null && _this$state$formError3 !== void 0 && _this$state$formError3.length)
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexGroup"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldPassword"], {
        placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.passwordPlaceholder', {
          defaultMessage: 'Password to connect to data source'
        }),
        type: 'dual',
        value: this.props.existingDataSource.auth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].UsernamePasswordType ? this.maskedPassword : (_this$state$auth$cred18 = this.state.auth.credentials) === null || _this$state$auth$cred18 === void 0 ? void 0 : _this$state$auth$cred18.password,
        isInvalid: !!((_this$state$formError4 = this.state.formErrorsByField.createCredential) !== null && _this$state$formError4 !== void 0 && (_this$state$formError4 = _this$state$formError4.password) !== null && _this$state$formError4 !== void 0 && _this$state$formError4.length),
        spellCheck: false,
        onChange: this.onChangePassword,
        onBlur: this.validatePassword,
        disabled: this.props.existingDataSource.auth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].UsernamePasswordType,
        "data-test-subj": "updateDataSourceFormPasswordField"
      })), this.props.existingDataSource.auth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].UsernamePasswordType ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], null, this.renderUpdatePasswordModal()) : null)));
    });
    _defineProperty(this, "didFormValuesChange", () => {
      var _formValues$auth$cred9, _auth$credentials, _formValues$auth$cred10, _auth$credentials2, _formValues$auth$cred11, _auth$credentials3;
      const formValues = {
        title: this.state.title,
        description: this.state.description,
        endpoint: this.props.existingDataSource.endpoint,
        auth: this.state.auth
      };
      const {
        title,
        description,
        auth
      } = this.props.existingDataSource;
      const isUsernameChanged = auth.type === formValues.auth.type && auth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].UsernamePasswordType && ((_formValues$auth$cred9 = formValues.auth.credentials) === null || _formValues$auth$cred9 === void 0 ? void 0 : _formValues$auth$cred9.username) !== ((_auth$credentials = auth.credentials) === null || _auth$credentials === void 0 ? void 0 : _auth$credentials.username);
      const isAuthTypeSigV4Unchanged = auth.type === formValues.auth.type && auth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].SigV4;
      const isRegionChanged = isAuthTypeSigV4Unchanged && ((_formValues$auth$cred10 = formValues.auth.credentials) === null || _formValues$auth$cred10 === void 0 ? void 0 : _formValues$auth$cred10.region) !== ((_auth$credentials2 = auth.credentials) === null || _auth$credentials2 === void 0 ? void 0 : _auth$credentials2.region);
      const isServiceNameChanged = isAuthTypeSigV4Unchanged && ((_formValues$auth$cred11 = formValues.auth.credentials) === null || _formValues$auth$cred11 === void 0 ? void 0 : _formValues$auth$cred11.service) !== ((_auth$credentials3 = auth.credentials) === null || _auth$credentials3 === void 0 ? void 0 : _auth$credentials3.service);
      const isRegisteredAuthCredentialChanged = this.isRegisteredAuthCredentialUpdated();
      if (formValues.title !== title || formValues.description !== description || formValues.auth.type !== auth.type || isUsernameChanged || isRegionChanged || isServiceNameChanged || isRegisteredAuthCredentialChanged) {
        this.setState({
          showUpdateOptions: true
        });
      } else {
        this.setState({
          showUpdateOptions: false
        });
      }
    });
    _defineProperty(this, "isRegisteredAuthCredentialUpdated", () => {
      var _auth$credentials4, _currentAuth$credenti;
      const {
        auth
      } = this.props.existingDataSource;
      const currentAuth = this.state.auth;
      if (currentAuth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].NoAuth || currentAuth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].UsernamePasswordType || currentAuth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].SigV4) {
        return false;
      }
      const existingAuthCredentials = Object(_utils__WEBPACK_IMPORTED_MODULE_11__["extractRegisteredAuthTypeCredentials"])((_auth$credentials4 = auth === null || auth === void 0 ? void 0 : auth.credentials) !== null && _auth$credentials4 !== void 0 ? _auth$credentials4 : {}, currentAuth.type, this.authenticationMethodRegistery);
      const registeredAuthCredentials = Object(_utils__WEBPACK_IMPORTED_MODULE_11__["extractRegisteredAuthTypeCredentials"])((_currentAuth$credenti = currentAuth === null || currentAuth === void 0 ? void 0 : currentAuth.credentials) !== null && _currentAuth$credenti !== void 0 ? _currentAuth$credenti : {}, currentAuth.type, this.authenticationMethodRegistery);
      return !fast_deep_equal__WEBPACK_IMPORTED_MODULE_4___default()(existingAuthCredentials, registeredAuthCredentials);
    });
    _defineProperty(this, "renderBottomBar", () => {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiBottomBar"], {
        "data-test-subj": "datasource-edit-bottomBar",
        affordForDisplacement: true
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexGroup"], {
        justifyContent: "spaceBetween",
        alignItems: "center",
        responsive: false,
        gutterSize: "s"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
        grow: false
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonEmpty"], {
        color: "ghost",
        size: "s",
        iconType: "cross",
        onClick: () => this.resetFormValues(),
        "aria-describedby": "aria-describedby.countOfUnsavedSettings",
        "data-test-subj": "datasource-edit-cancelButton"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.editDataSource.cancelButtonLabel",
        defaultMessage: "Cancel changes"
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
        grow: false
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], {
        className: "mgtAdvancedSettingsForm__button",
        disabled: !this.isFormValid(),
        color: "secondary",
        fill: true,
        size: "s",
        iconType: "check",
        isLoading: this.state.isLoading,
        onClick: this.onClickUpdateDataSource,
        "data-test-subj": "datasource-edit-saveButton"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.editDataSource.saveButtonLabel",
        defaultMessage: "Save changes"
      })))));
    });
    _defineProperty(this, "renderContent", () => {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, this.renderHeader(), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiForm"], {
        onChange: () => this.onChangeFormValues(),
        "data-test-subj": "data-source-edit"
      }, this.renderConnectionDetailsSection(), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "m"
      }), this.renderEndpointSection(), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "m"
      }), this.renderAuthenticationSection()), this.state.showUpdateOptions ? this.renderBottomBar() : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "xl"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "xl"
      }));
    });
    this.authenticationMethodRegistery = context.services.authenticationMethodRegistery;
    this.authOptions = this.authenticationMethodRegistery.getAllAuthenticationMethods().map(authMethod => {
      return authMethod.credentialSourceOption;
    });
    const initialSelectedAuthMethod = Object(_utils__WEBPACK_IMPORTED_MODULE_11__["getDefaultAuthMethod"])(this.authenticationMethodRegistery);
    this.state = {
      formErrorsByField: {
        ..._validation__WEBPACK_IMPORTED_MODULE_8__["defaultValidation"]
      },
      title: '',
      description: '',
      endpoint: '',
      auth: {
        type: initialSelectedAuthMethod === null || initialSelectedAuthMethod === void 0 ? void 0 : initialSelectedAuthMethod.name,
        credentials: {
          ...(initialSelectedAuthMethod === null || initialSelectedAuthMethod === void 0 ? void 0 : initialSelectedAuthMethod.credentialFormField)
        }
      },
      showUpdatePasswordModal: false,
      showUpdateAwsCredentialModal: false,
      showUpdateOptions: false,
      isLoading: false
    };
  }
  componentDidMount() {
    this.setFormValuesForEditMode();
  }
  setFormValuesForEditMode() {
    if (this.props.existingDataSource) {
      var _auth$credentials5;
      const {
        title,
        description,
        endpoint,
        auth
      } = this.props.existingDataSource;
      const registeredAuthCredentials = Object(_utils__WEBPACK_IMPORTED_MODULE_11__["extractRegisteredAuthTypeCredentials"])((_auth$credentials5 = auth.credentials) !== null && _auth$credentials5 !== void 0 ? _auth$credentials5 : {}, auth.type, this.authenticationMethodRegistery);
      this.setState({
        title,
        description: description || '',
        endpoint,
        auth: {
          type: auth.type,
          credentials: {
            ...registeredAuthCredentials
          }
        }
      });
    }
  }
  render() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, this.renderContent());
  }
}
_defineProperty(EditDataSourceForm, "contextType", _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7__["context"]);

/***/ }),

/***/ "./public/components/edit_data_source/components/header/header.tsx":
/*!*************************************************************************!*\
  !*** ./public/components/edit_data_source/components/header/header.tsx ***!
  \*************************************************************************/
/*! exports provided: Header */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Header", function() { return Header; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4__);
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */






const Header = ({
  showDeleteIcon,
  isFormValid,
  onClickDeleteIcon,
  onClickTestConnection,
  onClickSetDefault,
  dataSourceName,
  isDefault
}) => {
  /* State Variables */
  const [isDeleteModalVisible, setIsDeleteModalVisible] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(false);
  const [isDefaultDataSourceState, setIsDefaultDataSourceState] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(isDefault);
  const changeTitle = Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4__["useOpenSearchDashboards"])().services.chrome.docTitle.change;
  changeTitle(dataSourceName);
  const setDefaultAriaLabel = _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.setDefaultDataSource', {
    defaultMessage: 'Set as a default Data Source.'
  });
  const renderDefaultIcon = () => {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonEmpty"], {
      onClick: () => {
        onClickSetDefault();
        setIsDefaultDataSourceState(!isDefaultDataSourceState);
      },
      disabled: isDefaultDataSourceState,
      iconType: isDefaultDataSourceState ? 'starFilled' : 'starEmpty',
      "aria-label": setDefaultAriaLabel,
      "data-test-subj": "editSetDefaultDataSource"
    }, isDefaultDataSourceState ? 'Default' : 'Set as default');
  };
  const renderDeleteButton = () => {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiToolTip"], {
      content: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.deleteThisDataSource', {
        defaultMessage: 'Delete this Data Source'
      })
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonIcon"], {
      color: "danger",
      "data-test-subj": "editDatasourceDeleteIcon",
      onClick: () => {
        setIsDeleteModalVisible(true);
      },
      iconType: "trash",
      iconSize: "m",
      size: "m",
      "aria-label": _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.deleteThisDataSource', {
        defaultMessage: 'Delete this Data Source'
      })
    })), isDeleteModalVisible ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiConfirmModal"], {
      title: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.deleteTitle', {
        defaultMessage: 'Delete data source connection'
      }),
      onCancel: () => {
        setIsDeleteModalVisible(false);
      },
      onConfirm: () => {
        setIsDeleteModalVisible(false);
        onClickDeleteIcon();
      },
      cancelButtonText: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.cancel', {
        defaultMessage: 'Cancel'
      }),
      confirmButtonText: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.delete', {
        defaultMessage: 'Delete'
      }),
      buttonColor: "danger",
      defaultFocusedButton: "confirm",
      "data-test-subj": "editDatasourceDeleteConfirmModal"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
      id: "dataSourcesManagement.editDataSource.deleteConfirmation",
      defaultMessage: "Any objects created using data from these sources, including Index Patterns, Visualizations, and Observability Panels, will be impacted."
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
      id: "dataSourcesManagement.editDataSource.deleteWarning",
      defaultMessage: "This action cannot be undone."
    }))) : null);
  };
  const renderTestConnectionButton = () => {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], {
      type: "submit",
      fill: false,
      disabled: !isFormValid,
      onClick: () => {
        onClickTestConnection();
      },
      "data-test-subj": "datasource-edit-testConnectionButton"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
      id: "dataSourcesManagement.createDataSource.testConnectionButton",
      defaultMessage: "Test connection"
    }));
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexGroup"], {
    justifyContent: "spaceBetween"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiTitle"], {
    "data-test-subj": "editDataSourceTitle"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h1", null, dataSourceName)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
    size: "s"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexGroup"], {
    alignItems: "baseline",
    gutterSize: "m",
    responsive: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: false
  }, renderDefaultIcon()), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: false
  }, renderTestConnectionButton()), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: false
  }, showDeleteIcon ? renderDeleteButton() : null))));
};

/***/ }),

/***/ "./public/components/edit_data_source/components/header/index.ts":
/*!***********************************************************************!*\
  !*** ./public/components/edit_data_source/components/header/index.ts ***!
  \***********************************************************************/
/*! exports provided: Header */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _header__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./header */ "./public/components/edit_data_source/components/header/header.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Header", function() { return _header__WEBPACK_IMPORTED_MODULE_0__["Header"]; });

/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */



/***/ }),

/***/ "./public/components/edit_data_source/components/update_aws_credential_modal/index.ts":
/*!********************************************************************************************!*\
  !*** ./public/components/edit_data_source/components/update_aws_credential_modal/index.ts ***!
  \********************************************************************************************/
/*! exports provided: UpdateAwsCredentialModal */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _update_aws_credential_modal__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./update_aws_credential_modal */ "./public/components/edit_data_source/components/update_aws_credential_modal/update_aws_credential_modal.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "UpdateAwsCredentialModal", function() { return _update_aws_credential_modal__WEBPACK_IMPORTED_MODULE_0__["UpdateAwsCredentialModal"]; });

/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */



/***/ }),

/***/ "./public/components/edit_data_source/components/update_aws_credential_modal/update_aws_credential_modal.tsx":
/*!*******************************************************************************************************************!*\
  !*** ./public/components/edit_data_source/components/update_aws_credential_modal/update_aws_credential_modal.tsx ***!
  \*******************************************************************************************************************/
/*! exports provided: UpdateAwsCredentialModal */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "UpdateAwsCredentialModal", function() { return UpdateAwsCredentialModal; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _data_source_management_public_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../../data_source_management/public/types */ "./public/types.ts");
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */






const UpdateAwsCredentialModal = ({
  region,
  service,
  handleUpdateAwsCredential,
  closeUpdateAwsCredentialModal
}) => {
  /* State Variables */
  const [newAccessKey, setNewAccessKey] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])('');
  const [isNewAccessKeyValid, setIsNewAccessKeyValid] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(true);
  const [newSecretKey, setNewSecretKey] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])('');
  const [isNewSecretKeyValid, setIsNewSecretKeyValid] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(true);
  const onClickUpdateAwsCredential = () => {
    if (isFormValid()) {
      handleUpdateAwsCredential(newAccessKey, newSecretKey);
    }
  };
  const isFormValid = () => {
    return !!(newAccessKey && newSecretKey);
  };
  const validateNewAccessKey = () => {
    setIsNewAccessKeyValid(!!newAccessKey);
  };
  const validateNewSecretKey = () => {
    setIsNewSecretKeyValid(!!newSecretKey);
  };
  const renderUpdateAwsCredentialModal = () => {
    var _sigV4ServiceOptions$;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiModal"], {
      onClose: closeUpdateAwsCredentialModal
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiModalHeader"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiModalHeaderTitle"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h1", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
      id: "dataSourcesManagement.editDataSource.updateStoredAwsCredential",
      defaultMessage: "Update stored AWS credential"
    })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiModalBody"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], {
      size: "m",
      style: {
        fontWeight: 300
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
      id: "dataSourcesManagement.editDataSource.updateStoredAwsCredentialDescription",
      defaultMessage: "Update access key and secret key to reflect accurate aws credential to gain access to the endpoint."
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
      size: "m"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiForm"], {
      "data-test-subj": "data-source-update-aws-credential"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
      label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.serviceName', {
        defaultMessage: 'Service Name'
      })
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], {
      size: "s",
      "data-test-subj": "data-source-update-credential-service-name"
    }, (_sigV4ServiceOptions$ = _data_source_management_public_types__WEBPACK_IMPORTED_MODULE_4__["sigV4ServiceOptions"].find(option => option.value === service)) === null || _sigV4ServiceOptions$ === void 0 ? void 0 : _sigV4ServiceOptions$.text)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
      label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.region', {
        defaultMessage: 'Region'
      })
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], {
      size: "s",
      "data-test-subj": "data-source-update-credential-region"
    }, region)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
      label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.newAccessKey', {
        defaultMessage: 'Updated access key'
      }),
      isInvalid: !isNewAccessKeyValid
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldPassword"], {
      name: "updatedAccessKey",
      "data-test-subj": "updateStoredAwsCredentialUpdatedAccessKeyField",
      placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.newAccessKeyPlaceHolder', {
        defaultMessage: 'Updated access key'
      }),
      type: 'dual',
      value: newAccessKey,
      isInvalid: !isNewAccessKeyValid,
      spellCheck: false,
      onChange: e => setNewAccessKey(e.target.value),
      onBlur: validateNewAccessKey
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
      label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.newSecretKey', {
        defaultMessage: 'Updated secret key'
      }),
      isInvalid: !isNewSecretKeyValid
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldPassword"], {
      name: "updatedSecretKey",
      "data-test-subj": "updateStoredAwsCredentialUpdatedSecretKeyField",
      placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.newSecretKeyPlaceHolder', {
        defaultMessage: 'Updated secret key'
      }),
      type: 'dual',
      value: newSecretKey,
      isInvalid: !isNewSecretKeyValid,
      spellCheck: false,
      onChange: e => setNewSecretKey(e.target.value),
      onBlur: validateNewSecretKey
    })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiModalFooter"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonEmpty"], {
      "data-test-subj": "updateStoredAwsCredentialCancelBtn",
      onClick: closeUpdateAwsCredentialModal
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
      id: "dataSourcesManagement.editDataSource.cancel",
      defaultMessage: "Cancel"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], {
      type: "submit",
      "data-test-subj": "updateStoredAwsCredentialConfirmBtn",
      onClick: onClickUpdateAwsCredential,
      fill: isFormValid(),
      disabled: !isFormValid()
    }, _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.updateStoredAwsCredential', {
      defaultMessage: 'Update stored aws credential'
    }))));
  };

  /* Return the modal */
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", null, " ", renderUpdateAwsCredentialModal(), " ");
};

/***/ }),

/***/ "./public/components/edit_data_source/components/update_password_modal/index.ts":
/*!**************************************************************************************!*\
  !*** ./public/components/edit_data_source/components/update_password_modal/index.ts ***!
  \**************************************************************************************/
/*! exports provided: UpdatePasswordModal */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _update_password_modal__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./update_password_modal */ "./public/components/edit_data_source/components/update_password_modal/update_password_modal.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "UpdatePasswordModal", function() { return _update_password_modal__WEBPACK_IMPORTED_MODULE_0__["UpdatePasswordModal"]; });

/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */



/***/ }),

/***/ "./public/components/edit_data_source/components/update_password_modal/update_password_modal.tsx":
/*!*******************************************************************************************************!*\
  !*** ./public/components/edit_data_source/components/update_password_modal/update_password_modal.tsx ***!
  \*******************************************************************************************************/
/*! exports provided: UpdatePasswordModal */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "UpdatePasswordModal", function() { return UpdatePasswordModal; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__);
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */





const UpdatePasswordModal = ({
  username,
  handleUpdatePassword,
  closeUpdatePasswordModal
}) => {
  /* State Variables */
  const [newPassword, setNewPassword] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])('');
  const [confirmNewPassword, setConfirmNewPassword] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])('');
  const [isNewPasswordValid, setIsNewPasswordValid] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(true);
  const [isConfirmNewPasswordValid, setIsConfirmNewPasswordValid] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])([]);
  const onClickUpdatePassword = () => {
    if (isFormValid()) {
      handleUpdatePassword(newPassword);
    }
  };
  const isFormValid = () => {
    return !!(newPassword && confirmNewPassword && confirmNewPassword === newPassword);
  };
  const validateNewPassword = () => {
    setIsNewPasswordValid(!!newPassword);
  };
  const validateConfirmNewPassword = () => {
    const invalidReason = [];
    if (!confirmNewPassword) {
      invalidReason.push('');
    } else if (confirmNewPassword !== newPassword) {
      invalidReason.push(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.passwordNoMatch', {
        defaultMessage: 'Passwords do not match'
      }));
    }
    setIsConfirmNewPasswordValid(invalidReason);
  };
  const renderUpdatePasswordModal = () => {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiModal"], {
      onClose: closeUpdatePasswordModal
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiModalHeader"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiModalHeaderTitle"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h1", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
      id: "dataSourcesManagement.editDataSource.updateStoredPassword",
      defaultMessage: "Update stored password"
    })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiModalBody"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], {
      size: "m",
      style: {
        fontWeight: 300
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
      id: "dataSourcesManagement.editDataSource.updateStoredPasswordDescription",
      defaultMessage: "Update credential password to reflect accurate password to gain access to the endpoint."
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
      size: "m"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiForm"], {
      "data-test-subj": "data-source-update-password"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
      label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.username', {
        defaultMessage: 'Username'
      })
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], {
      size: "s",
      "data-test-subj": "data-source-update-password-username"
    }, username)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
      label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.newPassword', {
        defaultMessage: 'Updated password'
      }),
      isInvalid: !isNewPasswordValid
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldPassword"], {
      name: "updatedPassword",
      "data-test-subj": "updateStoredPasswordUpdatedPasswordField",
      placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.newPasswordPlaceHolder', {
        defaultMessage: 'Updated password'
      }),
      type: 'dual',
      value: newPassword,
      isInvalid: !isNewPasswordValid,
      spellCheck: false,
      onChange: e => setNewPassword(e.target.value),
      onBlur: validateNewPassword
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
      label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.confirmNewPassword', {
        defaultMessage: 'Confirm Updated password'
      }),
      isInvalid: !!isConfirmNewPasswordValid.length,
      error: isConfirmNewPasswordValid
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldPassword"], {
      name: "confirmUpdatedPassword",
      "data-test-subj": "updateStoredPasswordConfirmUpdatedPasswordField",
      placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.confirmNewPasswordPlaceHolder', {
        defaultMessage: 'Confirm Updated password'
      }),
      type: 'dual',
      value: confirmNewPassword,
      isInvalid: !!isConfirmNewPasswordValid.length,
      spellCheck: false,
      onChange: e => setConfirmNewPassword(e.target.value),
      onBlur: validateConfirmNewPassword
    })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiModalFooter"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonEmpty"], {
      "data-test-subj": "updateStoredPasswordCancelBtn",
      onClick: closeUpdatePasswordModal
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
      id: "dataSourcesManagement.editDataSource.cancel",
      defaultMessage: "Cancel"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], {
      type: "submit",
      "data-test-subj": "updateStoredPasswordConfirmBtn",
      onClick: onClickUpdatePassword,
      fill: isFormValid(),
      disabled: !isFormValid()
    }, _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.updateStoredPassword', {
      defaultMessage: 'Update stored password'
    }))));
  };

  /* Return the modal */
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", null, " ", renderUpdatePasswordModal(), " ");
};

/***/ }),

/***/ "./public/components/edit_data_source/edit_data_source.tsx":
/*!*****************************************************************!*\
  !*** ./public/components/edit_data_source/edit_data_source.tsx ***!
  \*****************************************************************/
/*! exports provided: EditDataSource, EditDataSourceWithRouter */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EditDataSource", function() { return EditDataSource; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EditDataSourceWithRouter", function() { return EditDataSourceWithRouter; });
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-router-dom */ "react-router-dom");
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_router_dom__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_use__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-use */ "../../../node_modules/react-use/lib/index.js");
/* harmony import */ var react_use__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_use__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../utils */ "./public/components/utils.ts");
/* harmony import */ var _breadcrumbs__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../breadcrumbs */ "./public/components/breadcrumbs.ts");
/* harmony import */ var _components_edit_form_edit_data_source_form__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./components/edit_form/edit_data_source_form */ "./public/components/edit_data_source/components/edit_form/edit_data_source_form.tsx");
/* harmony import */ var _loading_mask__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../loading_mask */ "./public/components/loading_mask/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../types */ "./public/types.ts");
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */













const defaultDataSource = {
  title: '',
  description: '',
  endpoint: '',
  auth: {
    type: _types__WEBPACK_IMPORTED_MODULE_11__["AuthType"].NoAuth,
    credentials: undefined
  }
};
const EditDataSource = props => {
  /* Initialization */
  const {
    uiSettings,
    savedObjects,
    setBreadcrumbs,
    http,
    notifications: {
      toasts
    }
  } = Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6__["useOpenSearchDashboards"])().services;
  const dataSourceID = props.match.params.id;

  /* State Variables */
  const [dataSource, setDataSource] = Object(react__WEBPACK_IMPORTED_MODULE_1__["useState"])(defaultDataSource);
  const [existingDatasourceNamesList, setExistingDatasourceNamesList] = Object(react__WEBPACK_IMPORTED_MODULE_1__["useState"])([]);
  const [isLoading, setIsLoading] = Object(react__WEBPACK_IMPORTED_MODULE_1__["useState"])(false);

  /* Fetch data source by id*/
  Object(react_use__WEBPACK_IMPORTED_MODULE_2__["useEffectOnce"])(() => {
    (async function () {
      await fetchDataSourceDetailsByID();
    })();
  });
  const fetchDataSourceDetailsByID = async () => {
    setIsLoading(true);
    try {
      const fetchDataSourceById = await Object(_utils__WEBPACK_IMPORTED_MODULE_7__["getDataSourceById"])(dataSourceID, savedObjects.client);
      const listOfDataSources = await Object(_utils__WEBPACK_IMPORTED_MODULE_7__["getDataSources"])(savedObjects.client);
      if (fetchDataSourceById) {
        setDataSource(fetchDataSourceById);
        setBreadcrumbs(Object(_breadcrumbs__WEBPACK_IMPORTED_MODULE_8__["getEditBreadcrumbs"])(fetchDataSourceById));
      }
      if (Array.isArray(listOfDataSources) && listOfDataSources.length) {
        setExistingDatasourceNamesList(listOfDataSources.map(datasource => {
          var _datasource$title;
          return (_datasource$title = datasource.title) === null || _datasource$title === void 0 ? void 0 : _datasource$title.toLowerCase();
        }));
      }
    } catch (e) {
      setDataSource(defaultDataSource);
      handleDisplayToastMessage({
        id: 'dataSourcesManagement.editDataSource.fetchDataSourceFailMsg',
        defaultMessage: 'Unable to find the Data Source.'
      });
      props.history.push('');
    } finally {
      setIsLoading(false);
    }
  };
  const handleSetDefault = async () => {
    await uiSettings.set('defaultDataSource', dataSourceID);
  };
  const isDefaultDataSource = uiSettings.get('defaultDataSource', null) === dataSourceID;

  /* Handle submit - create data source*/
  const handleSubmit = async attributes => {
    await Object(_utils__WEBPACK_IMPORTED_MODULE_7__["updateDataSourceById"])(savedObjects.client, dataSourceID, attributes);
    await fetchDataSourceDetailsByID();
  };
  const handleDisplayToastMessage = ({
    id,
    defaultMessage,
    success
  }) => {
    if (success) {
      toasts.addSuccess(_osd_i18n__WEBPACK_IMPORTED_MODULE_4__["i18n"].translate(id, {
        defaultMessage
      }));
    } else {
      toasts.addWarning(_osd_i18n__WEBPACK_IMPORTED_MODULE_4__["i18n"].translate(id, {
        defaultMessage
      }));
    }
  };

  /* Handle delete - data source*/
  const handleDelete = async () => {
    setIsLoading(true);
    try {
      await Object(_utils__WEBPACK_IMPORTED_MODULE_7__["deleteDataSourceById"])(props.match.params.id, savedObjects.client);
      props.history.push('');
    } catch (e) {
      setIsLoading(false);
      handleDisplayToastMessage({
        id: 'dataSourcesManagement.editDataSource.deleteDataSourceFailMsg',
        defaultMessage: 'Unable to delete the Data Source due to some errors. Please try it again.'
      });
    }
  };

  /* Handle Test connection */
  const handleTestConnection = async attributes => {
    await Object(_utils__WEBPACK_IMPORTED_MODULE_7__["testConnection"])(http, attributes, dataSourceID);
  };

  /* Render the edit wizard */
  const renderContent = () => {
    if (!isLoading && (!dataSource || !dataSource.id)) {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("h1", {
        "data-test-subj": "dataSourceNotFound"
      }, "Data Source not found!");
    }
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1___default.a.Fragment, null, dataSource && dataSource.endpoint ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_edit_form_edit_data_source_form__WEBPACK_IMPORTED_MODULE_9__["EditDataSourceForm"], {
      existingDataSource: dataSource,
      existingDatasourceNamesList: existingDatasourceNamesList,
      isDefault: isDefaultDataSource,
      onDeleteDataSource: handleDelete,
      onSetDefaultDataSource: handleSetDefault,
      handleSubmit: handleSubmit,
      displayToastMessage: handleDisplayToastMessage,
      handleTestConnection: handleTestConnection
    }) : null, isLoading || !(dataSource !== null && dataSource !== void 0 && dataSource.endpoint) ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_loading_mask__WEBPACK_IMPORTED_MODULE_10__["LoadingMask"], null) : null);
  };
  if (!isLoading && !(dataSource !== null && dataSource !== void 0 && dataSource.endpoint)) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("h1", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_5__["FormattedMessage"], {
      id: "dataSourcesManagement.editDataSource.dataSourceNotFound",
      defaultMessage: "Data Source not found!"
    }));
  }
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiSpacer"], {
    size: "m"
  }), renderContent());
};
const EditDataSourceWithRouter = Object(react_router_dom__WEBPACK_IMPORTED_MODULE_0__["withRouter"])(EditDataSource);

/***/ }),

/***/ "./public/components/edit_data_source/index.ts":
/*!*****************************************************!*\
  !*** ./public/components/edit_data_source/index.ts ***!
  \*****************************************************/
/*! exports provided: EditDataSourceWithRouter */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _edit_data_source__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./edit_data_source */ "./public/components/edit_data_source/edit_data_source.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EditDataSourceWithRouter", function() { return _edit_data_source__WEBPACK_IMPORTED_MODULE_0__["EditDataSourceWithRouter"]; });

/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */



/***/ }),

/***/ "./public/components/loading_mask/index.ts":
/*!*************************************************!*\
  !*** ./public/components/loading_mask/index.ts ***!
  \*************************************************/
/*! exports provided: LoadingMask */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _loading_mask__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./loading_mask */ "./public/components/loading_mask/loading_mask.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "LoadingMask", function() { return _loading_mask__WEBPACK_IMPORTED_MODULE_0__["LoadingMask"]; });

/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */



/***/ }),

/***/ "./public/components/loading_mask/loading_mask.tsx":
/*!*********************************************************!*\
  !*** ./public/components/loading_mask/loading_mask.tsx ***!
  \*********************************************************/
/*! exports provided: LoadingMask */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "LoadingMask", function() { return LoadingMask; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */



const LoadingMask = () => {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiOverlayMask"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiLoadingSpinner"], {
    size: "xl"
  }));
};

/***/ }),

/***/ "./public/components/validation/datasource_form_validation.ts":
/*!********************************************************************!*\
  !*** ./public/components/validation/datasource_form_validation.ts ***!
  \********************************************************************/
/*! exports provided: defaultValidation, isTitleValid, performDataSourceFormValidation */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "defaultValidation", function() { return defaultValidation; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isTitleValid", function() { return isTitleValid; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "performDataSourceFormValidation", function() { return performDataSourceFormValidation; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils */ "./public/components/utils.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../types */ "./public/types.ts");
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */




const defaultValidation = {
  title: [],
  endpoint: [],
  createCredential: {
    username: [],
    password: []
  },
  awsCredential: {
    region: [],
    accessKey: [],
    secretKey: [],
    service: []
  }
};
const isTitleValid = (title, existingDatasourceNamesList, existingTitle) => {
  var _title$trim;
  const isValid = {
    valid: true,
    error: ''
  };
  /* Title validation */
  if (!(title !== null && title !== void 0 && (_title$trim = title.trim) !== null && _title$trim !== void 0 && _title$trim.call(title).length)) {
    isValid.valid = false;
  } else if (title.toLowerCase() !== existingTitle.toLowerCase() && Array.isArray(existingDatasourceNamesList) && existingDatasourceNamesList.includes(title.toLowerCase())) {
    /* title already exists */
    isValid.valid = false;
    isValid.error = _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('dataSourcesManagement.validation.titleExists', {
      defaultMessage: 'This title is already in use'
    });
  }
  return isValid;
};
const performDataSourceFormValidation = (formValues, existingDatasourceNamesList, existingTitle, authenticationMethodRegistery) => {
  var _formValues$auth, _formValues$auth2, _formValues$auth3;
  /* Title validation */
  const titleValid = isTitleValid(formValues === null || formValues === void 0 ? void 0 : formValues.title, existingDatasourceNamesList, existingTitle);
  if (!titleValid.valid) {
    return false;
  }

  /* Endpoint Validation */
  if (!Object(_utils__WEBPACK_IMPORTED_MODULE_1__["isValidUrl"])(formValues === null || formValues === void 0 ? void 0 : formValues.endpoint)) {
    return false;
  }

  /* Credential Validation */

  if ((formValues === null || formValues === void 0 || (_formValues$auth = formValues.auth) === null || _formValues$auth === void 0 ? void 0 : _formValues$auth.type) === _types__WEBPACK_IMPORTED_MODULE_2__["AuthType"].NoAuth) {
    return true;
  } else if ((formValues === null || formValues === void 0 || (_formValues$auth2 = formValues.auth) === null || _formValues$auth2 === void 0 ? void 0 : _formValues$auth2.type) === _types__WEBPACK_IMPORTED_MODULE_2__["AuthType"].UsernamePasswordType) {
    var _formValues$auth$cred, _formValues$auth$cred2;
    /* Username */
    if (!((_formValues$auth$cred = formValues.auth.credentials) !== null && _formValues$auth$cred !== void 0 && _formValues$auth$cred.username)) {
      return false;
    }

    /* password */
    if (!((_formValues$auth$cred2 = formValues.auth.credentials) !== null && _formValues$auth$cred2 !== void 0 && _formValues$auth$cred2.password)) {
      return false;
    }
  } else if ((formValues === null || formValues === void 0 || (_formValues$auth3 = formValues.auth) === null || _formValues$auth3 === void 0 ? void 0 : _formValues$auth3.type) === _types__WEBPACK_IMPORTED_MODULE_2__["AuthType"].SigV4) {
    var _formValues$auth$cred3, _formValues$auth$cred4, _formValues$auth$cred5, _formValues$auth$cred6;
    /* Access key */
    if (!((_formValues$auth$cred3 = formValues.auth.credentials) !== null && _formValues$auth$cred3 !== void 0 && _formValues$auth$cred3.accessKey)) {
      return false;
    }

    /* Secret key */
    if (!((_formValues$auth$cred4 = formValues.auth.credentials) !== null && _formValues$auth$cred4 !== void 0 && _formValues$auth$cred4.secretKey)) {
      return false;
    }

    /* Region */
    if (!((_formValues$auth$cred5 = formValues.auth.credentials) !== null && _formValues$auth$cred5 !== void 0 && _formValues$auth$cred5.region)) {
      return false;
    }

    /* Service Name */
    if (!((_formValues$auth$cred6 = formValues.auth.credentials) !== null && _formValues$auth$cred6 !== void 0 && _formValues$auth$cred6.service)) {
      return false;
    }
  } else {
    var _formValues$auth$cred7, _formValues$auth4, _formValues$auth$type, _formValues$auth5;
    const registeredCredentials = Object(_utils__WEBPACK_IMPORTED_MODULE_1__["extractRegisteredAuthTypeCredentials"])((_formValues$auth$cred7 = formValues === null || formValues === void 0 || (_formValues$auth4 = formValues.auth) === null || _formValues$auth4 === void 0 ? void 0 : _formValues$auth4.credentials) !== null && _formValues$auth$cred7 !== void 0 ? _formValues$auth$cred7 : {}, (_formValues$auth$type = formValues === null || formValues === void 0 || (_formValues$auth5 = formValues.auth) === null || _formValues$auth5 === void 0 ? void 0 : _formValues$auth5.type) !== null && _formValues$auth$type !== void 0 ? _formValues$auth$type : '', authenticationMethodRegistery);
    for (const credentialValue of Object.values(registeredCredentials)) {
      if (credentialValue.trim().length === 0) {
        return false;
      }
    }
  }
  return true;
};

/***/ }),

/***/ "./public/components/validation/index.ts":
/*!***********************************************!*\
  !*** ./public/components/validation/index.ts ***!
  \***********************************************/
/*! exports provided: defaultValidation, isTitleValid, performDataSourceFormValidation */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _datasource_form_validation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./datasource_form_validation */ "./public/components/validation/datasource_form_validation.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "defaultValidation", function() { return _datasource_form_validation__WEBPACK_IMPORTED_MODULE_0__["defaultValidation"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isTitleValid", function() { return _datasource_form_validation__WEBPACK_IMPORTED_MODULE_0__["isTitleValid"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "performDataSourceFormValidation", function() { return _datasource_form_validation__WEBPACK_IMPORTED_MODULE_0__["performDataSourceFormValidation"]; });

/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */



/***/ }),

/***/ "./public/management_app/index.ts":
/*!****************************************!*\
  !*** ./public/management_app/index.ts ***!
  \****************************************/
/*! exports provided: mountManagementSection */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _mount_management_section__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./mount_management_section */ "./public/management_app/mount_management_section.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "mountManagementSection", function() { return _mount_management_section__WEBPACK_IMPORTED_MODULE_0__["mountManagementSection"]; });

/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */



/***/ }),

/***/ "./public/management_app/mount_management_section.tsx":
/*!************************************************************!*\
  !*** ./public/management_app/mount_management_section.tsx ***!
  \************************************************************/
/*! exports provided: mountManagementSection */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "mountManagementSection", function() { return mountManagementSection; });
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-dom */ "react-dom");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-router-dom */ "react-router-dom");
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_router_dom__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _components_create_data_source_wizard__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../components/create_data_source_wizard */ "./public/components/create_data_source_wizard/index.ts");
/* harmony import */ var _components_data_source_table__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../components/data_source_table */ "./public/components/data_source_table/index.ts");
/* harmony import */ var _components_edit_data_source__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../components/edit_data_source */ "./public/components/edit_data_source/index.ts");
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */









async function mountManagementSection(getStartServices, params, authMethodsRegistry) {
  const [{
    chrome,
    application,
    savedObjects,
    uiSettings,
    notifications,
    overlays,
    http,
    docLinks
  }] = await getStartServices();
  const deps = {
    chrome,
    application,
    savedObjects,
    uiSettings,
    notifications,
    overlays,
    http,
    docLinks,
    setBreadcrumbs: params.setBreadcrumbs,
    authenticationMethodRegistery: authMethodsRegistry
  };
  react_dom__WEBPACK_IMPORTED_MODULE_2___default.a.render( /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4__["OpenSearchDashboardsContextProvider"], {
    services: deps
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_0__["I18nProvider"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_3__["Router"], {
    history: params.history
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_3__["Switch"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_3__["Route"], {
    path: ['/create']
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_create_data_source_wizard__WEBPACK_IMPORTED_MODULE_5__["CreateDataSourceWizardWithRouter"], null)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_3__["Route"], {
    path: ['/:id']
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_edit_data_source__WEBPACK_IMPORTED_MODULE_7__["EditDataSourceWithRouter"], null)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_3__["Route"], {
    path: ['/']
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_data_source_table__WEBPACK_IMPORTED_MODULE_6__["DataSourceTableWithRouter"], null)))))), params.element);
  return () => {
    chrome.docTitle.reset();
    react_dom__WEBPACK_IMPORTED_MODULE_2___default.a.unmountComponentAtNode(params.element);
  };
}

/***/ })

}]);
//# sourceMappingURL=dataSourceManagement.chunk.1.js.map