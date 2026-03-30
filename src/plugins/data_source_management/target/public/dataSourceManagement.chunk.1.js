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
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */


function getListBreadcrumbs() {
  return [{
    text: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('dataSourcesManagement.dataSources.listBreadcrumb', {
      defaultMessage: 'Data sources'
    }),
    href: "/"
  }];
}
function getCreateBreadcrumbs() {
  return [].concat(_toConsumableArray(getListBreadcrumbs()), [{
    text: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('dataSourcesManagement.dataSources.createBreadcrumb', {
      defaultMessage: 'Create data source'
    }),
    href: "/create"
  }]);
}
function getEditBreadcrumbs(dataSource) {
  return [].concat(_toConsumableArray(getListBreadcrumbs()), [{
    text: dataSource.title,
    href: "/".concat(dataSource.id)
  }]);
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




var CreateButton = function CreateButton(_ref) {
  var history = _ref.history,
    isEmptyState = _ref.isEmptyState,
    dataTestSubj = _ref.dataTestSubj;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], {
    "data-test-subj": dataTestSubj,
    fill: isEmptyState ? false : true,
    onClick: function onClick() {
      return history.push('/create');
    }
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
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); Object.defineProperty(subClass, "prototype", { writable: false }); if (superClass) _setPrototypeOf(subClass, superClass); }
function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }
function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return _possibleConstructorReturn(this, result); }; }
function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } else if (call !== void 0) { throw new TypeError("Derived constructors may only return object or undefined"); } return _assertThisInitialized(self); }
function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }
function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */











var CreateDataSourceForm = /*#__PURE__*/function (_React$Component) {
  _inherits(CreateDataSourceForm, _React$Component);
  var _super = _createSuper(CreateDataSourceForm);
  function CreateDataSourceForm(props, context) {
    var _this;
    _classCallCheck(this, CreateDataSourceForm);
    _this = _super.call(this, props, context);
    _defineProperty(_assertThisInitialized(_this), "context", void 0);
    _defineProperty(_assertThisInitialized(_this), "authOptions", []);
    _defineProperty(_assertThisInitialized(_this), "isNoAuthOptionEnabled", void 0);
    _defineProperty(_assertThisInitialized(_this), "authenticationMethodRegistery", void 0);
    /* Validations */
    _defineProperty(_assertThisInitialized(_this), "isFormValid", function () {
      return Object(_validation__WEBPACK_IMPORTED_MODULE_8__["performDataSourceFormValidation"])(_this.state, _this.props.existingDatasourceNamesList, '', _this.authenticationMethodRegistery);
    });
    /* Events */
    _defineProperty(_assertThisInitialized(_this), "onChangeTitle", function (e) {
      _this.setState({
        title: e.target.value
      });
    });
    _defineProperty(_assertThisInitialized(_this), "validateTitle", function () {
      var isValid = Object(_validation__WEBPACK_IMPORTED_MODULE_8__["isTitleValid"])(_this.state.title, _this.props.existingDatasourceNamesList, '');
      _this.setState({
        formErrorsByField: _objectSpread(_objectSpread({}, _this.state.formErrorsByField), {}, {
          title: isValid.valid ? [] : [isValid.error]
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onChangeDescription", function (e) {
      _this.setState({
        description: e.target.value
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onChangeEndpoint", function (e) {
      _this.setState({
        endpoint: e.target.value
      });
    });
    _defineProperty(_assertThisInitialized(_this), "validateEndpoint", function () {
      var isValid = Object(_utils__WEBPACK_IMPORTED_MODULE_9__["isValidUrl"])(_this.state.endpoint);
      _this.setState({
        formErrorsByField: _objectSpread(_objectSpread({}, _this.state.formErrorsByField), {}, {
          endpoint: isValid ? [] : ['']
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onChangeAuthType", function (authType) {
      var credentials = _this.state.auth.credentials;
      var registeredAuthCredentials = Object(_utils__WEBPACK_IMPORTED_MODULE_9__["extractRegisteredAuthTypeCredentials"])(credentials !== null && credentials !== void 0 ? credentials : {}, authType, _this.authenticationMethodRegistery);
      _this.setState({
        auth: _objectSpread(_objectSpread({}, _this.state.auth), {}, {
          type: authType,
          credentials: _objectSpread({}, registeredAuthCredentials)
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onChangeSigV4ServiceName", function (service) {
      _this.setState({
        auth: _objectSpread(_objectSpread({}, _this.state.auth), {}, {
          credentials: _objectSpread(_objectSpread({}, _this.state.auth.credentials), {}, {
            service: service
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onChangeUsername", function (e) {
      _this.setState({
        auth: _objectSpread(_objectSpread({}, _this.state.auth), {}, {
          credentials: _objectSpread(_objectSpread({}, _this.state.auth.credentials), {}, {
            username: e.target.value
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "validateUsername", function () {
      var _this$state$auth$cred;
      var isValid = !!((_this$state$auth$cred = _this.state.auth.credentials.username) !== null && _this$state$auth$cred !== void 0 && _this$state$auth$cred.trim().length);
      _this.setState({
        formErrorsByField: _objectSpread(_objectSpread({}, _this.state.formErrorsByField), {}, {
          createCredential: _objectSpread(_objectSpread({}, _this.state.formErrorsByField.createCredential), {}, {
            username: isValid ? [] : ['']
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onChangePassword", function (e) {
      _this.setState({
        auth: _objectSpread(_objectSpread({}, _this.state.auth), {}, {
          credentials: _objectSpread(_objectSpread({}, _this.state.auth.credentials), {}, {
            password: e.target.value
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "validatePassword", function () {
      var isValid = !!_this.state.auth.credentials.password;
      _this.setState({
        formErrorsByField: _objectSpread(_objectSpread({}, _this.state.formErrorsByField), {}, {
          createCredential: _objectSpread(_objectSpread({}, _this.state.formErrorsByField.createCredential), {}, {
            password: isValid ? [] : ['']
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onChangeRegion", function (e) {
      _this.setState({
        auth: _objectSpread(_objectSpread({}, _this.state.auth), {}, {
          credentials: _objectSpread(_objectSpread({}, _this.state.auth.credentials), {}, {
            region: e.target.value
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "validateRegion", function () {
      var _this$state$auth$cred2;
      var isValid = !!((_this$state$auth$cred2 = _this.state.auth.credentials.region) !== null && _this$state$auth$cred2 !== void 0 && _this$state$auth$cred2.trim().length);
      _this.setState({
        formErrorsByField: _objectSpread(_objectSpread({}, _this.state.formErrorsByField), {}, {
          awsCredential: _objectSpread(_objectSpread({}, _this.state.formErrorsByField.awsCredential), {}, {
            region: isValid ? [] : ['']
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onChangeAccessKey", function (e) {
      _this.setState({
        auth: _objectSpread(_objectSpread({}, _this.state.auth), {}, {
          credentials: _objectSpread(_objectSpread({}, _this.state.auth.credentials), {}, {
            accessKey: e.target.value
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "validateAccessKey", function () {
      var isValid = !!_this.state.auth.credentials.accessKey;
      _this.setState({
        formErrorsByField: _objectSpread(_objectSpread({}, _this.state.formErrorsByField), {}, {
          awsCredential: _objectSpread(_objectSpread({}, _this.state.formErrorsByField.awsCredential), {}, {
            accessKey: isValid ? [] : ['']
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onChangeSecretKey", function (e) {
      _this.setState({
        auth: _objectSpread(_objectSpread({}, _this.state.auth), {}, {
          credentials: _objectSpread(_objectSpread({}, _this.state.auth.credentials), {}, {
            secretKey: e.target.value
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "validateSecretKey", function () {
      var isValid = !!_this.state.auth.credentials.secretKey;
      _this.setState({
        formErrorsByField: _objectSpread(_objectSpread({}, _this.state.formErrorsByField), {}, {
          awsCredential: _objectSpread(_objectSpread({}, _this.state.formErrorsByField.awsCredential), {}, {
            secretKey: isValid ? [] : ['']
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onClickCreateNewDataSource", function () {
      if (_this.isFormValid()) {
        var _formValues = _this.getFormValues();

        /* Remove credentials object for NoAuth */
        if (_this.state.auth.type === _types__WEBPACK_IMPORTED_MODULE_5__["AuthType"].NoAuth) {
          delete _formValues.auth.credentials;
        }
        /* Submit */
        _this.props.handleSubmit(_formValues);
      }
    });
    _defineProperty(_assertThisInitialized(_this), "onClickTestConnection", function () {
      if (_this.isFormValid()) {
        /* Submit */
        _this.props.handleTestConnection(_this.getFormValues());
      }
    });
    _defineProperty(_assertThisInitialized(_this), "getFormValues", function () {
      var credentials = _this.state.auth.credentials;
      var authType = _this.state.auth.type;
      if (authType === _types__WEBPACK_IMPORTED_MODULE_5__["AuthType"].NoAuth) {
        credentials = {};
      } else if (authType === _types__WEBPACK_IMPORTED_MODULE_5__["AuthType"].UsernamePasswordType) {
        credentials = {
          username: _this.state.auth.credentials.username,
          password: _this.state.auth.credentials.password
        };
      } else if (authType === _types__WEBPACK_IMPORTED_MODULE_5__["AuthType"].SigV4) {
        credentials = {
          region: _this.state.auth.credentials.region,
          accessKey: _this.state.auth.credentials.accessKey,
          secretKey: _this.state.auth.credentials.secretKey,
          service: _this.state.auth.credentials.service || _data_source_common_data_sources__WEBPACK_IMPORTED_MODULE_4__["SigV4ServiceName"].OpenSearch
        };
      } else {
        var _credentials;
        var currentCredentials = (_credentials = credentials) !== null && _credentials !== void 0 ? _credentials : {};
        credentials = Object(_utils__WEBPACK_IMPORTED_MODULE_9__["extractRegisteredAuthTypeCredentials"])(currentCredentials, authType, _this.authenticationMethodRegistery);
      }
      return {
        title: _this.state.title,
        description: _this.state.description,
        endpoint: _this.state.endpoint,
        auth: _objectSpread(_objectSpread({}, _this.state.auth), {}, {
          credentials: credentials
        })
      };
    });
    _defineProperty(_assertThisInitialized(_this), "handleStateChange", function (state) {
      _this.setState(state);
    });
    _defineProperty(_assertThisInitialized(_this), "getCredentialFormFromRegistry", function (authType) {
      var registeredAuthMethod = _this.authenticationMethodRegistery.getAuthenticationMethod(authType);
      var authCredentialForm = registeredAuthMethod === null || registeredAuthMethod === void 0 ? void 0 : registeredAuthMethod.credentialForm;
      if (authCredentialForm !== undefined) {
        return authCredentialForm(_this.state, _this.handleStateChange);
      }
      return null;
    });
    /* Render methods */
    /* Render header*/
    _defineProperty(_assertThisInitialized(_this), "renderHeader", function () {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_header__WEBPACK_IMPORTED_MODULE_6__["Header"], null);
    });
    /* Render Section header*/
    _defineProperty(_assertThisInitialized(_this), "renderSectionHeader", function (i18nId, defaultMessage) {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], {
        grow: false
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h4", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: i18nId,
        defaultMessage: defaultMessage
      }))));
    });
    /* Render field label with Optional text*/
    _defineProperty(_assertThisInitialized(_this), "renderFieldLabelAsOptional", function (i18nId, defaultMessage) {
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
    _defineProperty(_assertThisInitialized(_this), "renderCreateNewCredentialsForm", function (type) {
      switch (type) {
        case _types__WEBPACK_IMPORTED_MODULE_5__["AuthType"].NoAuth:
          return null;
        case _types__WEBPACK_IMPORTED_MODULE_5__["AuthType"].UsernamePasswordType:
          return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
            label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.username', {
              defaultMessage: 'Username'
            }),
            isInvalid: !!_this.state.formErrorsByField.createCredential.username.length,
            error: _this.state.formErrorsByField.createCredential.username
          }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
            placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.usernamePlaceholder', {
              defaultMessage: 'Username to connect to data source'
            }),
            isInvalid: !!_this.state.formErrorsByField.createCredential.username.length,
            value: _this.state.auth.credentials.username || '',
            onChange: _this.onChangeUsername,
            onBlur: _this.validateUsername,
            "data-test-subj": "createDataSourceFormUsernameField"
          })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
            label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.password', {
              defaultMessage: 'Password'
            }),
            isInvalid: !!_this.state.formErrorsByField.createCredential.password.length,
            error: _this.state.formErrorsByField.createCredential.password
          }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldPassword"], {
            isInvalid: !!_this.state.formErrorsByField.createCredential.password.length,
            placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.passwordPlaceholder', {
              defaultMessage: 'Password to connect to data source'
            }),
            type: 'dual',
            value: _this.state.auth.credentials.password || '',
            onChange: _this.onChangePassword,
            onBlur: _this.validatePassword,
            spellCheck: false,
            "data-test-subj": "createDataSourceFormPasswordField"
          })));
        case _types__WEBPACK_IMPORTED_MODULE_5__["AuthType"].SigV4:
          return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
            label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.region', {
              defaultMessage: 'Region'
            }),
            isInvalid: !!_this.state.formErrorsByField.awsCredential.region.length,
            error: _this.state.formErrorsByField.awsCredential.region
          }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
            placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.regionPlaceholder', {
              defaultMessage: 'AWS Region, e.g. us-west-2'
            }),
            isInvalid: !!_this.state.formErrorsByField.awsCredential.region.length,
            value: _this.state.auth.credentials.region || '',
            onChange: _this.onChangeRegion,
            onBlur: _this.validateRegion,
            "data-test-subj": "createDataSourceFormRegionField"
          })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
            label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.serviceName', {
              defaultMessage: 'Service Name'
            })
          }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSuperSelect"], {
            options: _types__WEBPACK_IMPORTED_MODULE_5__["sigV4ServiceOptions"],
            valueOfSelected: _this.state.auth.credentials.service,
            onChange: function onChange(value) {
              return _this.onChangeSigV4ServiceName(value);
            },
            name: "ServiceName",
            "data-test-subj": "createDataSourceFormSigV4ServiceTypeSelect"
          })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
            label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.accessKey', {
              defaultMessage: 'Access Key'
            }),
            isInvalid: !!_this.state.formErrorsByField.awsCredential.accessKey.length,
            error: _this.state.formErrorsByField.awsCredential.accessKey
          }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldPassword"], {
            isInvalid: !!_this.state.formErrorsByField.awsCredential.accessKey.length,
            placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.accessKeyPlaceholder', {
              defaultMessage: 'AWS access key'
            }),
            type: 'dual',
            value: _this.state.auth.credentials.accessKey || '',
            onChange: _this.onChangeAccessKey,
            onBlur: _this.validateAccessKey,
            spellCheck: false,
            "data-test-subj": "createDataSourceFormAccessKeyField"
          })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
            label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.secretKey', {
              defaultMessage: 'Secret Key'
            }),
            isInvalid: !!_this.state.formErrorsByField.awsCredential.secretKey.length,
            error: _this.state.formErrorsByField.awsCredential.secretKey
          }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldPassword"], {
            isInvalid: !!_this.state.formErrorsByField.awsCredential.secretKey.length,
            placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.secretKeyPlaceholder', {
              defaultMessage: 'AWS secret key'
            }),
            type: 'dual',
            value: _this.state.auth.credentials.secretKey || '',
            onChange: _this.onChangeSecretKey,
            onBlur: _this.validateSecretKey,
            spellCheck: false,
            "data-test-subj": "createDataSourceFormSecretKeyField"
          })));
        default:
          return _this.getCredentialFormFromRegistry(type);
      }
    });
    _defineProperty(_assertThisInitialized(_this), "renderContent", function () {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiPageContent"], null, _this.renderHeader(), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "m"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiForm"], {
        "data-test-subj": "data-source-creation"
      }, _this.renderSectionHeader('dataSourceManagement.connectToDataSource.connectionDetails', 'Connection Details'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "s"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.title', {
          defaultMessage: 'Title'
        }),
        isInvalid: !!_this.state.formErrorsByField.title.length,
        error: _this.state.formErrorsByField.title
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
        name: "dataSourceTitle",
        value: _this.state.title || '',
        placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.titlePlaceHolder', {
          defaultMessage: 'Title'
        }),
        isInvalid: !!_this.state.formErrorsByField.title.length,
        onChange: _this.onChangeTitle,
        onBlur: _this.validateTitle,
        "data-test-subj": "createDataSourceFormTitleField"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _this.renderFieldLabelAsOptional('dataSourceManagement.createDataSource.description', 'Description')
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
        name: "dataSourceDescription",
        value: _this.state.description || '',
        placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.descriptionPlaceholder', {
          defaultMessage: 'Description of the data source'
        }),
        onChange: _this.onChangeDescription,
        "data-test-subj": "createDataSourceFormDescriptionField"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.endpointURL', {
          defaultMessage: 'Endpoint URL'
        }),
        isInvalid: !!_this.state.formErrorsByField.endpoint.length,
        error: _this.state.formErrorsByField.endpoint
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
        name: "endpoint",
        value: _this.state.endpoint || '',
        placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.endpointPlaceholder', {
          defaultMessage: 'https://connectionurl.com'
        }),
        isInvalid: !!_this.state.formErrorsByField.endpoint.length,
        onChange: _this.onChangeEndpoint,
        onBlur: _this.validateEndpoint,
        "data-test-subj": "createDataSourceFormEndpointField"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "xl"
      }), _this.renderSectionHeader('dataSourceManagement.connectToDataSource.authenticationHeader', 'Authentication Method'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "m"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.createDataSource.authenticationMethodDescription",
        defaultMessage: "Enter the authentication details to access the endpoint."
      }), _this.isNoAuthOptionEnabled && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.createDataSource.authenticationMethodDescription",
        defaultMessage: " If no authentication is required, select "
      }), _this.isNoAuthOptionEnabled && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("b", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.createDataSource.noAuthentication",
        defaultMessage: "No authentication"
      })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "l"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSuperSelect"], {
        options: _this.authOptions,
        valueOfSelected: _this.state.auth.type,
        onChange: function onChange(value) {
          return _this.onChangeAuthType(value);
        },
        disabled: _this.authOptions.length <= 1,
        name: "Credential",
        "data-test-subj": "createDataSourceFormAuthTypeSelect"
      })), _this.renderCreateNewCredentialsForm(_this.state.auth.type), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "xl"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexGroup"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
        grow: false
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], {
        type: "submit",
        fill: false,
        disabled: !_this.isFormValid(),
        onClick: _this.onClickTestConnection,
        "data-test-subj": "createDataSourceTestConnectionButton"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.createDataSource.testConnectionButton",
        defaultMessage: "Test connection"
      }))))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "xxl"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "xl"
      }), _this.renderBottomBar());
    });
    _defineProperty(_assertThisInitialized(_this), "renderBottomBar", function () {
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
        onClick: _this.props.handleCancel,
        "aria-describedby": "aria-describedby.countOfUnsavedSettings",
        "data-test-subj": "cancelCreateDataSourceButton"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.createDataSource.cancelButtonLabel",
        defaultMessage: "Cancel"
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
        grow: false
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], {
        className: "mgtAdvancedSettingsForm__button",
        disabled: !_this.isFormValid(),
        color: "secondary",
        fill: _this.isFormValid(),
        size: "s",
        iconType: "check",
        onClick: _this.onClickCreateNewDataSource,
        "data-test-subj": "createDataSourceButton"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.createDataSource.createButtonLabel",
        defaultMessage: "Create data source"
      })))));
    });
    _this.authenticationMethodRegistery = context.services.authenticationMethodRegistery;
    var registeredAuthMethods = _this.authenticationMethodRegistery.getAllAuthenticationMethods();
    var initialSelectedAuthMethod = Object(_utils__WEBPACK_IMPORTED_MODULE_9__["getDefaultAuthMethod"])(_this.authenticationMethodRegistery);
    _this.isNoAuthOptionEnabled = _this.authenticationMethodRegistery.getAuthenticationMethod(_types__WEBPACK_IMPORTED_MODULE_5__["AuthType"].NoAuth) !== undefined;
    _this.authOptions = registeredAuthMethods.map(function (authMethod) {
      return authMethod.credentialSourceOption;
    });
    _this.state = {
      formErrorsByField: _objectSpread({}, _validation__WEBPACK_IMPORTED_MODULE_8__["defaultValidation"]),
      title: '',
      description: '',
      endpoint: '',
      auth: {
        type: initialSelectedAuthMethod === null || initialSelectedAuthMethod === void 0 ? void 0 : initialSelectedAuthMethod.name,
        credentials: _objectSpread({}, initialSelectedAuthMethod === null || initialSelectedAuthMethod === void 0 ? void 0 : initialSelectedAuthMethod.credentialFormField)
      }
    };
    return _this;
  }
  _createClass(CreateDataSourceForm, [{
    key: "render",
    value: function render() {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, this.renderContent());
    }
  }]);
  return CreateDataSourceForm;
}(react__WEBPACK_IMPORTED_MODULE_0___default.a.Component);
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






var Header = function Header() {
  var changeTitle = Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4__["useOpenSearchDashboards"])().services.chrome.docTitle.change;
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
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */










var CreateDataSourceWizard = function CreateDataSourceWizard(props) {
  /* Initialization */
  var _useOpenSearchDashboa = Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4__["useOpenSearchDashboards"])().services,
    savedObjects = _useOpenSearchDashboa.savedObjects,
    setBreadcrumbs = _useOpenSearchDashboa.setBreadcrumbs,
    http = _useOpenSearchDashboa.http,
    toasts = _useOpenSearchDashboa.notifications.toasts;

  /* State Variables */
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])([]),
    _useState2 = _slicedToArray(_useState, 2),
    existingDatasourceNamesList = _useState2[0],
    setExistingDatasourceNamesList = _useState2[1];
  var _useState3 = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(false),
    _useState4 = _slicedToArray(_useState3, 2),
    isLoading = _useState4[0],
    setIsLoading = _useState4[1];

  /* Set breadcrumb */
  Object(react_use__WEBPACK_IMPORTED_MODULE_2__["useEffectOnce"])(function () {
    setBreadcrumbs(Object(_breadcrumbs__WEBPACK_IMPORTED_MODULE_5__["getCreateBreadcrumbs"])());
    getExistingDataSourceNames();
  });

  /* fetch datasources */
  var getExistingDataSourceNames = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
      var listOfDataSources;
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            setIsLoading(true);
            _context.prev = 1;
            _context.next = 4;
            return Object(_utils__WEBPACK_IMPORTED_MODULE_7__["getDataSources"])(savedObjects.client);
          case 4:
            listOfDataSources = _context.sent;
            if (Array.isArray(listOfDataSources) && listOfDataSources.length) {
              setExistingDatasourceNamesList(listOfDataSources.map(function (datasource) {
                var _datasource$title;
                return (_datasource$title = datasource.title) === null || _datasource$title === void 0 ? void 0 : _datasource$title.toLowerCase();
              }));
            }
            _context.next = 12;
            break;
          case 8:
            _context.prev = 8;
            _context.t0 = _context["catch"](1);
            handleDisplayToastMessage({
              id: 'dataSourcesManagement.createDataSource.existingDatasourceNames',
              defaultMessage: 'Unable to fetch some resources.'
            });
            props.history.push('');
          case 12:
            _context.prev = 12;
            setIsLoading(false);
            return _context.finish(12);
          case 15:
          case "end":
            return _context.stop();
        }
      }, _callee, null, [[1, 8, 12, 15]]);
    }));
    return function getExistingDataSourceNames() {
      return _ref.apply(this, arguments);
    };
  }();

  /* Handle submit - create data source*/
  var handleSubmit = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(attributes) {
      var version;
      return _regeneratorRuntime().wrap(function _callee2$(_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            setIsLoading(true);
            _context2.prev = 1;
            _context2.next = 4;
            return Object(_utils__WEBPACK_IMPORTED_MODULE_7__["fetchDataSourceVersion"])(http, attributes);
          case 4:
            version = _context2.sent;
            attributes.dataSourceVersion = version.dataSourceVersion;
            _context2.next = 8;
            return Object(_utils__WEBPACK_IMPORTED_MODULE_7__["createSingleDataSource"])(savedObjects.client, attributes);
          case 8:
            props.history.push('');
            _context2.next = 15;
            break;
          case 11:
            _context2.prev = 11;
            _context2.t0 = _context2["catch"](1);
            setIsLoading(false);
            handleDisplayToastMessage({
              id: 'dataSourcesManagement.createDataSource.createDataSourceFailMsg',
              defaultMessage: 'Creation of the Data Source failed with some errors.'
            });
          case 15:
          case "end":
            return _context2.stop();
        }
      }, _callee2, null, [[1, 11]]);
    }));
    return function handleSubmit(_x) {
      return _ref2.apply(this, arguments);
    };
  }();

  /* Handle submit - create data source*/
  var handleTestConnection = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3(attributes) {
      return _regeneratorRuntime().wrap(function _callee3$(_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            setIsLoading(true);
            _context3.prev = 1;
            _context3.next = 4;
            return Object(_utils__WEBPACK_IMPORTED_MODULE_7__["testConnection"])(http, attributes);
          case 4:
            handleDisplayToastMessage({
              id: 'dataSourcesManagement.createDataSource.testConnectionSuccessMsg',
              defaultMessage: 'Connecting to the endpoint using the provided authentication method was successful.',
              success: true
            });
            _context3.next = 10;
            break;
          case 7:
            _context3.prev = 7;
            _context3.t0 = _context3["catch"](1);
            handleDisplayToastMessage({
              id: 'dataSourcesManagement.createDataSource.testConnectionFailMsg',
              defaultMessage: 'Failed Connecting to the endpoint using the provided authentication method.'
            });
          case 10:
            _context3.prev = 10;
            setIsLoading(false);
            return _context3.finish(10);
          case 13:
          case "end":
            return _context3.stop();
        }
      }, _callee3, null, [[1, 7, 10, 13]]);
    }));
    return function handleTestConnection(_x2) {
      return _ref3.apply(this, arguments);
    };
  }();
  var handleDisplayToastMessage = function handleDisplayToastMessage(_ref4) {
    var id = _ref4.id,
      defaultMessage = _ref4.defaultMessage,
      success = _ref4.success;
    if (success) {
      toasts.addSuccess(_osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate(id, {
        defaultMessage: defaultMessage
      }));
    } else {
      toasts.addDanger(_osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate(id, {
        defaultMessage: defaultMessage
      }));
    }
  };

  /* Render the creation wizard */
  var renderContent = function renderContent() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_components_create_form__WEBPACK_IMPORTED_MODULE_6__["CreateDataSourceForm"], {
      handleSubmit: handleSubmit,
      handleTestConnection: handleTestConnection,
      handleCancel: function handleCancel() {
        return props.history.push('');
      },
      existingDatasourceNamesList: existingDatasourceNamesList
    }), isLoading ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_loading_mask__WEBPACK_IMPORTED_MODULE_8__["LoadingMask"], null) : null);
  };
  return renderContent();
};
var CreateDataSourceWizardWithRouter = Object(react_router_dom__WEBPACK_IMPORTED_MODULE_1__["withRouter"])(CreateDataSourceWizard);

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
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */













/* Table config */
var pagination = {
  initialPageSize: 10,
  pageSizeOptions: [5, 10, 25, 50]
};
var sorting = {
  sort: {
    field: 'title',
    direction: 'asc'
  }
};
var DataSourceTable = function DataSourceTable(_ref) {
  var history = _ref.history;
  var _useOpenSearchDashboa = Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7__["useOpenSearchDashboards"])().services,
    chrome = _useOpenSearchDashboa.chrome,
    setBreadcrumbs = _useOpenSearchDashboa.setBreadcrumbs,
    savedObjects = _useOpenSearchDashboa.savedObjects,
    toasts = _useOpenSearchDashboa.notifications.toasts;

  /* Component state variables */
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_1__["useState"])([]),
    _useState2 = _slicedToArray(_useState, 2),
    dataSources = _useState2[0],
    setDataSources = _useState2[1];
  var _useState3 = Object(react__WEBPACK_IMPORTED_MODULE_1__["useState"])([]),
    _useState4 = _slicedToArray(_useState3, 2),
    selectedDataSources = _useState4[0],
    setSelectedDataSources = _useState4[1];
  var _React$useState = react__WEBPACK_IMPORTED_MODULE_1___default.a.useState(false),
    _React$useState2 = _slicedToArray(_React$useState, 2),
    isLoading = _React$useState2[0],
    setIsLoading = _React$useState2[1];
  var _React$useState3 = react__WEBPACK_IMPORTED_MODULE_1___default.a.useState(false),
    _React$useState4 = _slicedToArray(_React$useState3, 2),
    isDeleting = _React$useState4[0],
    setIsDeleting = _React$useState4[1];
  var _React$useState5 = react__WEBPACK_IMPORTED_MODULE_1___default.a.useState(false),
    _React$useState6 = _slicedToArray(_React$useState5, 2),
    confirmDeleteVisible = _React$useState6[0],
    setConfirmDeleteVisible = _React$useState6[1];

  /* useEffectOnce hook to avoid these methods called multiple times when state is updated. */
  Object(react_use__WEBPACK_IMPORTED_MODULE_3__["useEffectOnce"])(function () {
    /* Update breadcrumb*/
    setBreadcrumbs(Object(_breadcrumbs__WEBPACK_IMPORTED_MODULE_6__["getListBreadcrumbs"])());

    /* Browser - Page Title */
    chrome.docTitle.change(_osd_i18n__WEBPACK_IMPORTED_MODULE_4__["i18n"].translate('dataSourcesManagement.dataSourcesTable.dataSourcesTitle', {
      defaultMessage: 'Data Sources'
    }));

    /* fetch data sources*/
    fetchDataSources();
  });
  var fetchDataSources = function fetchDataSources() {
    setIsLoading(true);
    Object(_utils__WEBPACK_IMPORTED_MODULE_9__["getDataSources"])(savedObjects.client).then(function (response) {
      setDataSources(response);
    })["catch"](function () {
      setDataSources([]);
      handleDisplayToastMessage({
        id: 'dataSourcesManagement.dataSourceListing.fetchDataSourceFailMsg',
        defaultMessage: 'Error occurred while fetching the records for Data sources.'
      });
    })["finally"](function () {
      setIsLoading(false);
    });
  };

  /* Table search config */
  var renderDeleteButton = function renderDeleteButton() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiButton"], {
      color: "danger",
      onClick: function onClick() {
        setConfirmDeleteVisible(true);
      },
      "data-test-subj": "deleteDataSourceConnections",
      disabled: selectedDataSources.length === 0
    }, "Delete ", selectedDataSources.length || '', " ", selectedDataSources.length ? 'connection' : '', selectedDataSources.length >= 2 ? 's' : '');
  };
  var renderToolsRight = function renderToolsRight() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], {
      key: "delete",
      grow: false
    }, renderDeleteButton());
  };
  var search = {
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
  var columns = [{
    field: 'title',
    name: 'Title',
    render: function render(name, index) {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiButtonEmpty"], _extends({
        size: "xs"
      }, Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7__["reactRouterNavigate"])(history, "".concat(index.id))), name));
    },
    dataType: 'string',
    sortable: function sortable(_ref2) {
      var title = _ref2.title;
      return title;
    }
  }, {
    field: 'description',
    name: 'Description',
    truncateText: true,
    mobileOptions: {
      show: false
    },
    dataType: 'string',
    sortable: function sortable(_ref3) {
      var description = _ref3.description;
      return description;
    }
  }];

  /* render delete modal*/
  var tableRenderDeleteModal = function tableRenderDeleteModal() {
    return confirmDeleteVisible ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiConfirmModal"], {
      title: _osd_i18n__WEBPACK_IMPORTED_MODULE_4__["i18n"].translate('dataSourcesManagement.dataSourcesTable.multiDeleteTitle', {
        defaultMessage: 'Delete data source connection(s)'
      }),
      onCancel: function onCancel() {
        setConfirmDeleteVisible(false);
      },
      onConfirm: function onConfirm() {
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
  var onClickDelete = function onClickDelete() {
    setIsDeleting(true);
    Object(_utils__WEBPACK_IMPORTED_MODULE_9__["deleteMultipleDataSources"])(savedObjects.client, selectedDataSources).then(function () {
      setSelectedDataSources([]);
      // Fetch data sources
      fetchDataSources();
      setConfirmDeleteVisible(false);
    })["catch"](function () {
      handleDisplayToastMessage({
        id: 'dataSourcesManagement.dataSourceListing.deleteDataSourceFailMsg',
        defaultMessage: 'Error occurred while deleting selected records for Data sources. Please try it again'
      });
    })["finally"](function () {
      setIsDeleting(false);
    });
  };

  /* Table selection handlers */
  var onSelectionChange = function onSelectionChange(selected) {
    setSelectedDataSources(selected);
  };
  var selection = {
    onSelectionChange: onSelectionChange
  };

  /* Toast Handlers */

  var handleDisplayToastMessage = function handleDisplayToastMessage(_ref4) {
    var id = _ref4.id,
      defaultMessage = _ref4.defaultMessage;
    toasts.addDanger(_osd_i18n__WEBPACK_IMPORTED_MODULE_4__["i18n"].translate(id, {
      defaultMessage: defaultMessage
    }));
  };

  /* Render Ui elements*/
  /* Create Data Source button */
  var createButton = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_create_button__WEBPACK_IMPORTED_MODULE_8__["CreateButton"], {
    history: history,
    dataTestSubj: "createDataSourceButton"
  });
  var createButtonEmptyState = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_create_button__WEBPACK_IMPORTED_MODULE_8__["CreateButton"], {
    history: history,
    isEmptyState: true,
    dataTestSubj: "createDataSourceButtonEmptyState"
  });

  /* Render header*/
  var renderHeader = function renderHeader() {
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
  var renderTableContent = function renderTableContent() {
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
  var renderEmptyState = function renderEmptyState() {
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
  var renderContent = function renderContent() {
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
var DataSourceTableWithRouter = Object(react_router_dom__WEBPACK_IMPORTED_MODULE_2__["withRouter"])(DataSourceTable);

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
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); Object.defineProperty(subClass, "prototype", { writable: false }); if (superClass) _setPrototypeOf(subClass, superClass); }
function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }
function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return _possibleConstructorReturn(this, result); }; }
function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } else if (call !== void 0) { throw new TypeError("Derived constructors may only return object or undefined"); } return _assertThisInitialized(self); }
function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }
function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */













var EditDataSourceForm = /*#__PURE__*/function (_React$Component) {
  _inherits(EditDataSourceForm, _React$Component);
  var _super = _createSuper(EditDataSourceForm);
  function EditDataSourceForm(props, context) {
    var _this;
    _classCallCheck(this, EditDataSourceForm);
    _this = _super.call(this, props, context);
    _defineProperty(_assertThisInitialized(_this), "context", void 0);
    _defineProperty(_assertThisInitialized(_this), "maskedPassword", '********');
    _defineProperty(_assertThisInitialized(_this), "authOptions", []);
    _defineProperty(_assertThisInitialized(_this), "authenticationMethodRegistery", void 0);
    _defineProperty(_assertThisInitialized(_this), "resetFormValues", function () {
      _this.setFormValuesForEditMode();
      _this.setState({
        showUpdateOptions: false
      });
    });
    /* Validations */
    _defineProperty(_assertThisInitialized(_this), "isFormValid", function () {
      return Object(_validation__WEBPACK_IMPORTED_MODULE_8__["performDataSourceFormValidation"])(_this.state, _this.props.existingDatasourceNamesList, _this.props.existingDataSource.title, _this.authenticationMethodRegistery);
    });
    /* Events */
    _defineProperty(_assertThisInitialized(_this), "onChangeTitle", function (e) {
      _this.setState({
        title: e.target.value
      });
    });
    _defineProperty(_assertThisInitialized(_this), "validateTitle", function () {
      var isValid = Object(_validation__WEBPACK_IMPORTED_MODULE_8__["isTitleValid"])(_this.state.title, _this.props.existingDatasourceNamesList, _this.props.existingDataSource.title);
      _this.setState({
        formErrorsByField: _objectSpread(_objectSpread({}, _this.state.formErrorsByField), {}, {
          title: isValid.valid ? [] : [isValid.error]
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onChangeAuthType", function (authType) {
      /* If the selected authentication type matches, utilize the existing data source's credentials directly.*/
      var credentials = _this.props.existingDataSource && authType === _this.props.existingDataSource.auth.type ? _this.props.existingDataSource.auth.credentials : _this.state.auth.credentials;
      var registeredAuthCredentials = Object(_utils__WEBPACK_IMPORTED_MODULE_11__["extractRegisteredAuthTypeCredentials"])(credentials !== null && credentials !== void 0 ? credentials : {}, authType, _this.authenticationMethodRegistery);
      _this.setState({
        auth: _objectSpread(_objectSpread({}, _this.state.auth), {}, {
          type: authType,
          credentials: _objectSpread({}, registeredAuthCredentials)
        })
      }, function () {
        _this.onChangeFormValues();
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onChangeDescription", function (e) {
      _this.setState({
        description: e.target.value
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onChangeUsername", function (e) {
      _this.setState({
        auth: _objectSpread(_objectSpread({}, _this.state.auth), {}, {
          credentials: _objectSpread(_objectSpread({}, _this.state.auth.credentials), {}, {
            username: e.target.value
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "validateUsername", function () {
      var _this$state$auth$cred;
      var isValid = !!((_this$state$auth$cred = _this.state.auth.credentials.username) !== null && _this$state$auth$cred !== void 0 && _this$state$auth$cred.trim().length);
      _this.setState({
        formErrorsByField: _objectSpread(_objectSpread({}, _this.state.formErrorsByField), {}, {
          createCredential: _objectSpread(_objectSpread({}, _this.state.formErrorsByField.createCredential), {}, {
            username: isValid ? [] : ['']
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "validatePassword", function () {
      var isValid = !!_this.state.auth.credentials.password;
      _this.setState({
        formErrorsByField: _objectSpread(_objectSpread({}, _this.state.formErrorsByField), {}, {
          createCredential: _objectSpread(_objectSpread({}, _this.state.formErrorsByField.createCredential), {}, {
            password: isValid ? [] : ['']
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onChangePassword", function (e) {
      _this.setState({
        auth: _objectSpread(_objectSpread({}, _this.state.auth), {}, {
          credentials: _objectSpread(_objectSpread({}, _this.state.auth.credentials), {}, {
            password: e.target.value
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onChangeSigV4ServiceName", function (service) {
      _this.setState({
        auth: _objectSpread(_objectSpread({}, _this.state.auth), {}, {
          credentials: _objectSpread(_objectSpread({}, _this.state.auth.credentials), {}, {
            service: service
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onChangeRegion", function (e) {
      _this.setState({
        auth: _objectSpread(_objectSpread({}, _this.state.auth), {}, {
          credentials: _objectSpread(_objectSpread({}, _this.state.auth.credentials), {}, {
            region: e.target.value
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "validateRegion", function () {
      var _this$state$auth$cred2;
      var isValid = !!((_this$state$auth$cred2 = _this.state.auth.credentials.region) !== null && _this$state$auth$cred2 !== void 0 && _this$state$auth$cred2.trim().length);
      _this.setState({
        formErrorsByField: _objectSpread(_objectSpread({}, _this.state.formErrorsByField), {}, {
          awsCredential: _objectSpread(_objectSpread({}, _this.state.formErrorsByField.awsCredential), {}, {
            region: isValid ? [] : ['']
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onChangeAccessKey", function (e) {
      _this.setState({
        auth: _objectSpread(_objectSpread({}, _this.state.auth), {}, {
          credentials: _objectSpread(_objectSpread({}, _this.state.auth.credentials), {}, {
            accessKey: e.target.value
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "validateAccessKey", function () {
      var _this$state$auth$cred3;
      var isValid = !!((_this$state$auth$cred3 = _this.state.auth.credentials) !== null && _this$state$auth$cred3 !== void 0 && _this$state$auth$cred3.accessKey);
      _this.setState({
        formErrorsByField: _objectSpread(_objectSpread({}, _this.state.formErrorsByField), {}, {
          awsCredential: _objectSpread(_objectSpread({}, _this.state.formErrorsByField.awsCredential), {}, {
            accessKey: isValid ? [] : ['']
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onChangeSecretKey", function (e) {
      _this.setState({
        auth: _objectSpread(_objectSpread({}, _this.state.auth), {}, {
          credentials: _objectSpread(_objectSpread({}, _this.state.auth.credentials), {}, {
            secretKey: e.target.value
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "validateSecretKey", function () {
      var _this$state$auth$cred4;
      var isValid = !!((_this$state$auth$cred4 = _this.state.auth.credentials) !== null && _this$state$auth$cred4 !== void 0 && _this$state$auth$cred4.secretKey);
      _this.setState({
        formErrorsByField: _objectSpread(_objectSpread({}, _this.state.formErrorsByField), {}, {
          awsCredential: _objectSpread(_objectSpread({}, _this.state.formErrorsByField.awsCredential), {}, {
            secretKey: isValid ? [] : ['']
          })
        })
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onClickUpdateDataSource", /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
      var _formValues$auth$cred, _formValues$auth$cred2, _formValues$auth$cred5, _formValues$auth$cred6, _formValues$auth$cred7, _formValues$auth$cred8, _this$state$auth$cred5;
      var _formValues, _formValues$auth$cred3, _formValues$auth$cred4, currentCredentials;
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            if (!_this.isFormValid()) {
              _context.next = 33;
              break;
            }
            // update data source endpoint is currently not supported/allowed
            _formValues = {
              title: _this.state.title,
              description: _this.state.description,
              auth: _this.state.auth
            };
            _context.t0 = _this.state.auth.type;
            _context.next = _context.t0 === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].NoAuth ? 5 : _context.t0 === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].SigV4 ? 7 : _context.t0 === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].UsernamePasswordType ? 11 : 16;
            break;
          case 5:
            delete _formValues.auth.credentials;
            return _context.abrupt("break", 19);
          case 7:
            (_formValues$auth$cred = _formValues.auth.credentials) === null || _formValues$auth$cred === void 0 || delete _formValues$auth$cred.username;
            (_formValues$auth$cred2 = _formValues.auth.credentials) === null || _formValues$auth$cred2 === void 0 || delete _formValues$auth$cred2.password;
            /* Remove access key and secret key if previously & currently SigV4 auth method is selected*/
            if (_this.props.existingDataSource.auth.type === _this.state.auth.type) {
              (_formValues$auth$cred3 = _formValues.auth.credentials) === null || _formValues$auth$cred3 === void 0 || delete _formValues$auth$cred3.accessKey;
              (_formValues$auth$cred4 = _formValues.auth.credentials) === null || _formValues$auth$cred4 === void 0 || delete _formValues$auth$cred4.secretKey;
            }
            return _context.abrupt("break", 19);
          case 11:
            (_formValues$auth$cred5 = _formValues.auth.credentials) === null || _formValues$auth$cred5 === void 0 || delete _formValues$auth$cred5.accessKey;
            (_formValues$auth$cred6 = _formValues.auth.credentials) === null || _formValues$auth$cred6 === void 0 || delete _formValues$auth$cred6.secretKey;
            (_formValues$auth$cred7 = _formValues.auth.credentials) === null || _formValues$auth$cred7 === void 0 || delete _formValues$auth$cred7.region;
            /* Remove password if previously & currently username & password auth method is selected*/
            if (_this.props.existingDataSource.auth.type === _this.state.auth.type) (_formValues$auth$cred8 = _formValues.auth.credentials) === null || _formValues$auth$cred8 === void 0 || delete _formValues$auth$cred8.password;
            return _context.abrupt("break", 19);
          case 16:
            currentCredentials = (_this$state$auth$cred5 = _this.state.auth.credentials) !== null && _this$state$auth$cred5 !== void 0 ? _this$state$auth$cred5 : {};
            _formValues.auth.credentials = Object(_utils__WEBPACK_IMPORTED_MODULE_11__["extractRegisteredAuthTypeCredentials"])(currentCredentials, _this.state.auth.type, _this.authenticationMethodRegistery);
            return _context.abrupt("break", 19);
          case 19:
            /* Submit */
            _this.setState({
              isLoading: true
            });
            _context.prev = 20;
            _context.next = 23;
            return _this.props.handleSubmit(_formValues);
          case 23:
            _this.setState({
              showUpdateOptions: false
            });
            _this.setFormValuesForEditMode();
            _context.next = 30;
            break;
          case 27:
            _context.prev = 27;
            _context.t1 = _context["catch"](20);
            _this.props.displayToastMessage({
              id: 'dataSourcesManagement.editDataSource.editDataSourceFailMsg',
              defaultMessage: 'Updating the Data Source failed with some errors.'
            });
          case 30:
            _context.prev = 30;
            _this.setState({
              isLoading: false
            });
            return _context.finish(30);
          case 33:
          case "end":
            return _context.stop();
        }
      }, _callee, null, [[20, 27, 30, 33]]);
    })));
    _defineProperty(_assertThisInitialized(_this), "onClickDeleteDataSource", /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
      return _regeneratorRuntime().wrap(function _callee2$(_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            if (!_this.props.onDeleteDataSource) {
              _context2.next = 3;
              break;
            }
            _context2.next = 3;
            return _this.props.onDeleteDataSource();
          case 3:
          case "end":
            return _context2.stop();
        }
      }, _callee2);
    })));
    _defineProperty(_assertThisInitialized(_this), "setDefaultDataSource", /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
      return _regeneratorRuntime().wrap(function _callee3$(_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            if (!_this.props.onSetDefaultDataSource) {
              _context3.next = 3;
              break;
            }
            _context3.next = 3;
            return _this.props.onSetDefaultDataSource();
          case 3:
          case "end":
            return _context3.stop();
        }
      }, _callee3);
    })));
    _defineProperty(_assertThisInitialized(_this), "onClickTestConnection", /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee4() {
      var _this$state$auth$cred6, _this$state$auth$cred7, _this$state$auth$cred8, _this$state$auth$cred9, _this$state$auth$cred10, _this$state$auth$cred11, _this$state$auth$cred12;
      var isNewCredential, credentials, currentCredentials, formValues;
      return _regeneratorRuntime().wrap(function _callee4$(_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            _this.setState({
              isLoading: true
            });
            isNewCredential = !!(_this.state.auth.type !== _this.props.existingDataSource.auth.type);
            credentials = _this.state.auth.credentials;
            _context4.t0 = _this.state.auth.type;
            _context4.next = _context4.t0 === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].UsernamePasswordType ? 6 : _context4.t0 === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].SigV4 ? 8 : _context4.t0 === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].NoAuth ? 10 : 12;
            break;
          case 6:
            credentials = {
              username: (_this$state$auth$cred6 = _this.state.auth.credentials) === null || _this$state$auth$cred6 === void 0 ? void 0 : _this$state$auth$cred6.username,
              password: isNewCredential ? (_this$state$auth$cred7 = _this.state.auth.credentials) === null || _this$state$auth$cred7 === void 0 ? void 0 : _this$state$auth$cred7.password : ''
            };
            return _context4.abrupt("break", 15);
          case 8:
            credentials = {
              service: (_this$state$auth$cred8 = _this.state.auth.credentials) === null || _this$state$auth$cred8 === void 0 ? void 0 : _this$state$auth$cred8.service,
              region: (_this$state$auth$cred9 = _this.state.auth.credentials) === null || _this$state$auth$cred9 === void 0 ? void 0 : _this$state$auth$cred9.region,
              accessKey: isNewCredential ? (_this$state$auth$cred10 = _this.state.auth.credentials) === null || _this$state$auth$cred10 === void 0 ? void 0 : _this$state$auth$cred10.accessKey : '',
              secretKey: isNewCredential ? (_this$state$auth$cred11 = _this.state.auth.credentials) === null || _this$state$auth$cred11 === void 0 ? void 0 : _this$state$auth$cred11.secretKey : ''
            };
            return _context4.abrupt("break", 15);
          case 10:
            credentials = undefined;
            return _context4.abrupt("break", 15);
          case 12:
            currentCredentials = (_this$state$auth$cred12 = _this.state.auth.credentials) !== null && _this$state$auth$cred12 !== void 0 ? _this$state$auth$cred12 : {};
            credentials = Object(_utils__WEBPACK_IMPORTED_MODULE_11__["extractRegisteredAuthTypeCredentials"])(currentCredentials, _this.state.auth.type, _this.authenticationMethodRegistery);
            return _context4.abrupt("break", 15);
          case 15:
            formValues = {
              title: _this.state.title,
              description: _this.state.description,
              endpoint: _this.state.endpoint,
              auth: _objectSpread(_objectSpread({}, _this.state.auth), {}, {
                credentials: credentials
              })
            };
            _context4.prev = 16;
            _context4.next = 19;
            return _this.props.handleTestConnection(formValues);
          case 19:
            _this.props.displayToastMessage({
              id: 'dataSourcesManagement.editDataSource.testConnectionSuccessMsg',
              defaultMessage: 'Connecting to the endpoint using the provided authentication method was successful.',
              success: true
            });
            _context4.next = 25;
            break;
          case 22:
            _context4.prev = 22;
            _context4.t1 = _context4["catch"](16);
            _this.props.displayToastMessage({
              id: 'dataSourcesManagement.editDataSource.testConnectionFailMsg',
              defaultMessage: 'Failed Connecting to the endpoint using the provided authentication method.'
            });
          case 25:
            _context4.prev = 25;
            _this.setState({
              isLoading: false
            });
            return _context4.finish(25);
          case 28:
          case "end":
            return _context4.stop();
        }
      }, _callee4, null, [[16, 22, 25, 28]]);
    })));
    _defineProperty(_assertThisInitialized(_this), "onChangeFormValues", function () {
      setTimeout(function () {
        _this.didFormValuesChange();
      }, 0);
    });
    /* Create new credentials*/
    _defineProperty(_assertThisInitialized(_this), "onClickUpdatePassword", function () {
      _this.setState({
        showUpdatePasswordModal: true
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onClickUpdateAwsCredential", function () {
      _this.setState({
        showUpdateAwsCredentialModal: true
      });
    });
    /* Update password */
    _defineProperty(_assertThisInitialized(_this), "updatePassword", /*#__PURE__*/function () {
      var _ref5 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee5(password) {
        var _this$props$existingD, title, description, auth, updateAttributes;
        return _regeneratorRuntime().wrap(function _callee5$(_context5) {
          while (1) switch (_context5.prev = _context5.next) {
            case 0:
              _this$props$existingD = _this.props.existingDataSource, title = _this$props$existingD.title, description = _this$props$existingD.description, auth = _this$props$existingD.auth;
              updateAttributes = {
                title: title,
                description: description,
                endpoint: undefined,
                auth: {
                  type: auth.type,
                  credentials: {
                    username: auth.credentials ? auth.credentials.username : '',
                    password: password
                  }
                }
              };
              _this.closePasswordModal();
              _context5.prev = 3;
              _context5.next = 6;
              return _this.props.handleSubmit(updateAttributes);
            case 6:
              _this.props.displayToastMessage({
                id: 'dataSourcesManagement.editDataSource.updatePasswordSuccessMsg',
                defaultMessage: 'Password updated successfully.',
                success: true
              });
              _context5.next = 12;
              break;
            case 9:
              _context5.prev = 9;
              _context5.t0 = _context5["catch"](3);
              _this.props.displayToastMessage({
                id: 'dataSourcesManagement.editDataSource.updatePasswordFailMsg',
                defaultMessage: 'Updating the stored password failed with some errors.'
              });
            case 12:
            case "end":
              return _context5.stop();
          }
        }, _callee5, null, [[3, 9]]);
      }));
      return function (_x) {
        return _ref5.apply(this, arguments);
      };
    }());
    /* Update aws credential */
    _defineProperty(_assertThisInitialized(_this), "updateAwsCredential", /*#__PURE__*/function () {
      var _ref6 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee6(accessKey, secretKey) {
        var _this$props$existingD2, title, description, auth, updateAttributes;
        return _regeneratorRuntime().wrap(function _callee6$(_context6) {
          while (1) switch (_context6.prev = _context6.next) {
            case 0:
              _this$props$existingD2 = _this.props.existingDataSource, title = _this$props$existingD2.title, description = _this$props$existingD2.description, auth = _this$props$existingD2.auth;
              updateAttributes = {
                title: title,
                description: description,
                endpoint: undefined,
                auth: {
                  type: auth.type,
                  credentials: {
                    region: auth.credentials ? auth.credentials.region : '',
                    accessKey: accessKey,
                    secretKey: secretKey
                  }
                }
              };
              _this.closeAwsCredentialModal();
              _context6.prev = 3;
              _context6.next = 6;
              return _this.props.handleSubmit(updateAttributes);
            case 6:
              _this.props.displayToastMessage({
                id: 'dataSourcesManagement.editDataSource.updatePasswordSuccessMsg',
                defaultMessage: 'Password updated successfully.',
                success: true
              });
              _context6.next = 12;
              break;
            case 9:
              _context6.prev = 9;
              _context6.t0 = _context6["catch"](3);
              _this.props.displayToastMessage({
                id: 'dataSourcesManagement.editDataSource.updatePasswordFailMsg',
                defaultMessage: 'Updating the stored password failed with some errors.'
              });
            case 12:
            case "end":
              return _context6.stop();
          }
        }, _callee6, null, [[3, 9]]);
      }));
      return function (_x2, _x3) {
        return _ref6.apply(this, arguments);
      };
    }());
    _defineProperty(_assertThisInitialized(_this), "handleStateChange", function (state) {
      _this.setState(state);
    });
    _defineProperty(_assertThisInitialized(_this), "getCredentialFormFromRegistry", function (authType) {
      var registeredAuthMethod = _this.authenticationMethodRegistery.getAuthenticationMethod(authType);
      var authCredentialForm = registeredAuthMethod === null || registeredAuthMethod === void 0 ? void 0 : registeredAuthMethod.credentialForm;
      if (authCredentialForm !== undefined) {
        return authCredentialForm(_this.state, _this.handleStateChange);
      }
      return null;
    });
    /* Render methods */
    /* Render modal for new credential */
    _defineProperty(_assertThisInitialized(_this), "closePasswordModal", function () {
      _this.setState({
        showUpdatePasswordModal: false
      });
    });
    _defineProperty(_assertThisInitialized(_this), "closeAwsCredentialModal", function () {
      _this.setState({
        showUpdateAwsCredentialModal: false
      });
    });
    _defineProperty(_assertThisInitialized(_this), "renderUpdatePasswordModal", function () {
      var _this$state$auth;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], {
        onClick: _this.onClickUpdatePassword,
        "data-test-subj": "editDatasourceUpdatePasswordBtn"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.editDataSource.updateStoredPassword",
        defaultMessage: "Update stored password"
      })), _this.state.showUpdatePasswordModal ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_update_password_modal__WEBPACK_IMPORTED_MODULE_9__["UpdatePasswordModal"], {
        username: ((_this$state$auth = _this.state.auth) === null || _this$state$auth === void 0 || (_this$state$auth = _this$state$auth.credentials) === null || _this$state$auth === void 0 ? void 0 : _this$state$auth.username) || '',
        handleUpdatePassword: _this.updatePassword,
        closeUpdatePasswordModal: _this.closePasswordModal
      }) : null);
    });
    _defineProperty(_assertThisInitialized(_this), "renderUpdateAwsCredentialModal", function () {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], {
        onClick: _this.onClickUpdateAwsCredential,
        "data-test-subj": "editDatasourceUpdateAwsCredentialBtn"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.editDataSource.updateStoredAwsCredential",
        defaultMessage: "Update stored AWS credential"
      })), _this.state.showUpdateAwsCredentialModal ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_update_aws_credential_modal__WEBPACK_IMPORTED_MODULE_10__["UpdateAwsCredentialModal"], {
        region: _this.state.auth.credentials.region,
        service: _this.state.auth.credentials.service,
        handleUpdateAwsCredential: _this.updateAwsCredential,
        closeUpdateAwsCredentialModal: _this.closeAwsCredentialModal
      }) : null);
    });
    /* Render header*/
    _defineProperty(_assertThisInitialized(_this), "renderHeader", function () {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_header__WEBPACK_IMPORTED_MODULE_5__["Header"], {
        showDeleteIcon: true,
        isFormValid: _this.isFormValid(),
        onClickDeleteIcon: _this.onClickDeleteDataSource,
        dataSourceName: _this.props.existingDataSource.title,
        onClickTestConnection: _this.onClickTestConnection,
        onClickSetDefault: _this.setDefaultDataSource,
        isDefault: _this.props.isDefault
      });
    });
    /* Render field label with Optional text*/
    _defineProperty(_assertThisInitialized(_this), "renderFieldLabelAsOptional", function (i18nId, defaultMessage) {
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
    _defineProperty(_assertThisInitialized(_this), "renderConnectionDetailsSection", function () {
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
        isInvalid: !!_this.state.formErrorsByField.title.length,
        error: _this.state.formErrorsByField.title,
        "data-test-subj": "editDataSourceTitleFormRow"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
        name: "dataSourceTitle",
        value: _this.state.title || '',
        placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.titlePlaceHolder', {
          defaultMessage: 'Title'
        }),
        isInvalid: !!_this.state.formErrorsByField.title.length,
        onChange: _this.onChangeTitle,
        onBlur: _this.validateTitle
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _this.renderFieldLabelAsOptional('dataSourceManagement.editDataSource.description', 'Description'),
        "data-test-subj": "editDataSourceDescriptionFormRow"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
        name: "dataSourceDescription",
        value: _this.state.description || '',
        placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.descriptionPlaceholder', {
          defaultMessage: 'Description of the data source'
        }),
        onChange: _this.onChangeDescription
      }))));
    });
    /* Render Connection Details Panel */
    _defineProperty(_assertThisInitialized(_this), "renderEndpointSection", function () {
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
        value: _this.props.existingDataSource.endpoint,
        disabled: true,
        fullWidth: true,
        "aria-disabled": true,
        "data-test-subj": "editDatasourceEndpointField"
      })));
    });
    /* Render Connection Details Panel */
    _defineProperty(_assertThisInitialized(_this), "renderAuthenticationSection", function () {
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
      }, _this.renderCredentialsSection()));
    });
    /* Render Credentials Existing & new */
    _defineProperty(_assertThisInitialized(_this), "renderCredentialsSection", function () {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.credential', {
          defaultMessage: 'Credential'
        })
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSuperSelect"], {
        options: _this.authOptions,
        valueOfSelected: _this.state.auth.type,
        onChange: function onChange(value) {
          return _this.onChangeAuthType(value);
        },
        disabled: _this.authOptions.length <= 1,
        name: "Credential",
        "data-test-subj": "editDataSourceSelectAuthType"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], null), _this.renderSelectedAuthType(_this.state.auth.type));
    });
    _defineProperty(_assertThisInitialized(_this), "renderSelectedAuthType", function (type) {
      switch (type) {
        case _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].NoAuth:
          return null;
        case _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].UsernamePasswordType:
          return _this.renderUsernamePasswordFields();
        case _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].SigV4:
          return _this.renderSigV4ContentFields();
        default:
          return _this.getCredentialFormFromRegistry(type);
      }
    });
    _defineProperty(_assertThisInitialized(_this), "renderSigV4ContentFields", function () {
      var _this$state$auth$cred13, _this$state$auth$cred14, _this$state$auth$cred15, _this$state$auth$cred16;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.region', {
          defaultMessage: 'Region'
        }),
        isInvalid: !!_this.state.formErrorsByField.awsCredential.region.length,
        error: _this.state.formErrorsByField.awsCredential.region
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
        placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.regionPlaceholder', {
          defaultMessage: 'AWS Region, e.g. us-west-2'
        }),
        isInvalid: !!_this.state.formErrorsByField.awsCredential.region.length,
        value: ((_this$state$auth$cred13 = _this.state.auth.credentials) === null || _this$state$auth$cred13 === void 0 ? void 0 : _this$state$auth$cred13.region) || '',
        onChange: _this.onChangeRegion,
        onBlur: _this.validateRegion,
        "data-test-subj": "editDataSourceFormRegionField"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.serviceName', {
          defaultMessage: 'Service Name'
        })
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSuperSelect"], {
        options: _types__WEBPACK_IMPORTED_MODULE_6__["sigV4ServiceOptions"],
        valueOfSelected: (_this$state$auth$cred14 = _this.state.auth.credentials) === null || _this$state$auth$cred14 === void 0 ? void 0 : _this$state$auth$cred14.service,
        onChange: function onChange(value) {
          return _this.onChangeSigV4ServiceName(value);
        },
        name: "ServiceName",
        "data-test-subj": "editDataSourceFormSigV4ServiceTypeSelect"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.accessKey', {
          defaultMessage: 'Access Key'
        }),
        isInvalid: !!_this.state.formErrorsByField.awsCredential.accessKey.length,
        error: _this.state.formErrorsByField.awsCredential.accessKey
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldPassword"], {
        isInvalid: !!_this.state.formErrorsByField.awsCredential.accessKey.length,
        placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.accessKeyPlaceholder', {
          defaultMessage: 'AWS access key'
        }),
        type: 'dual',
        value: _this.props.existingDataSource.auth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].SigV4 ? _this.maskedPassword : (_this$state$auth$cred15 = _this.state.auth.credentials) === null || _this$state$auth$cred15 === void 0 ? void 0 : _this$state$auth$cred15.accessKey,
        onChange: _this.onChangeAccessKey,
        onBlur: _this.validateAccessKey,
        spellCheck: false,
        disabled: _this.props.existingDataSource.auth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].SigV4,
        "data-test-subj": "editDataSourceFormAccessKeyField"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.secretKey', {
          defaultMessage: 'Secret Key'
        }),
        isInvalid: !!_this.state.formErrorsByField.awsCredential.secretKey.length,
        error: _this.state.formErrorsByField.awsCredential.secretKey
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldPassword"], {
        isInvalid: !!_this.state.formErrorsByField.awsCredential.secretKey.length,
        placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.createDataSource.secretKeyPlaceholder', {
          defaultMessage: 'AWS secret key'
        }),
        type: 'dual',
        value: _this.props.existingDataSource.auth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].SigV4 ? _this.maskedPassword : (_this$state$auth$cred16 = _this.state.auth.credentials) === null || _this$state$auth$cred16 === void 0 ? void 0 : _this$state$auth$cred16.secretKey,
        onChange: _this.onChangeSecretKey,
        onBlur: _this.validateSecretKey,
        spellCheck: false,
        disabled: _this.props.existingDataSource.auth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].SigV4,
        "data-test-subj": "editDataSourceFormSecretKeyField"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], null), _this.props.existingDataSource.auth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].SigV4 ? _this.renderUpdateAwsCredentialModal() : null);
    });
    _defineProperty(_assertThisInitialized(_this), "renderUsernamePasswordFields", function () {
      var _this$state$formError, _this$state$auth$cred17, _this$state$formError2, _this$state$formError3, _this$state$auth$cred18, _this$state$formError4;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.username', {
          defaultMessage: 'Username'
        }),
        isInvalid: !!((_this$state$formError = _this.state.formErrorsByField.createCredential) !== null && _this$state$formError !== void 0 && (_this$state$formError = _this$state$formError.username) !== null && _this$state$formError !== void 0 && _this$state$formError.length),
        "data-test-subj": "editDatasourceUsernameFormRow"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
        name: "datasourceUsername",
        placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.usernamePlaceholder', {
          defaultMessage: 'Username to connect to data source'
        }),
        value: ((_this$state$auth$cred17 = _this.state.auth.credentials) === null || _this$state$auth$cred17 === void 0 ? void 0 : _this$state$auth$cred17.username) || '',
        isInvalid: !!((_this$state$formError2 = _this.state.formErrorsByField.createCredential) !== null && _this$state$formError2 !== void 0 && (_this$state$formError2 = _this$state$formError2.username) !== null && _this$state$formError2 !== void 0 && _this$state$formError2.length),
        onChange: _this.onChangeUsername,
        onBlur: _this.validateUsername
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.password', {
          defaultMessage: 'Password'
        }),
        isInvalid: !!((_this$state$formError3 = _this.state.formErrorsByField.createCredential) !== null && _this$state$formError3 !== void 0 && (_this$state$formError3 = _this$state$formError3.password) !== null && _this$state$formError3 !== void 0 && _this$state$formError3.length)
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexGroup"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldPassword"], {
        placeholder: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.passwordPlaceholder', {
          defaultMessage: 'Password to connect to data source'
        }),
        type: 'dual',
        value: _this.props.existingDataSource.auth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].UsernamePasswordType ? _this.maskedPassword : (_this$state$auth$cred18 = _this.state.auth.credentials) === null || _this$state$auth$cred18 === void 0 ? void 0 : _this$state$auth$cred18.password,
        isInvalid: !!((_this$state$formError4 = _this.state.formErrorsByField.createCredential) !== null && _this$state$formError4 !== void 0 && (_this$state$formError4 = _this$state$formError4.password) !== null && _this$state$formError4 !== void 0 && _this$state$formError4.length),
        spellCheck: false,
        onChange: _this.onChangePassword,
        onBlur: _this.validatePassword,
        disabled: _this.props.existingDataSource.auth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].UsernamePasswordType,
        "data-test-subj": "updateDataSourceFormPasswordField"
      })), _this.props.existingDataSource.auth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].UsernamePasswordType ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], null, _this.renderUpdatePasswordModal()) : null)));
    });
    _defineProperty(_assertThisInitialized(_this), "didFormValuesChange", function () {
      var _formValues$auth$cred9, _auth$credentials, _formValues$auth$cred10, _auth$credentials2, _formValues$auth$cred11, _auth$credentials3;
      var formValues = {
        title: _this.state.title,
        description: _this.state.description,
        endpoint: _this.props.existingDataSource.endpoint,
        auth: _this.state.auth
      };
      var _this$props$existingD3 = _this.props.existingDataSource,
        title = _this$props$existingD3.title,
        description = _this$props$existingD3.description,
        auth = _this$props$existingD3.auth;
      var isUsernameChanged = auth.type === formValues.auth.type && auth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].UsernamePasswordType && ((_formValues$auth$cred9 = formValues.auth.credentials) === null || _formValues$auth$cred9 === void 0 ? void 0 : _formValues$auth$cred9.username) !== ((_auth$credentials = auth.credentials) === null || _auth$credentials === void 0 ? void 0 : _auth$credentials.username);
      var isAuthTypeSigV4Unchanged = auth.type === formValues.auth.type && auth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].SigV4;
      var isRegionChanged = isAuthTypeSigV4Unchanged && ((_formValues$auth$cred10 = formValues.auth.credentials) === null || _formValues$auth$cred10 === void 0 ? void 0 : _formValues$auth$cred10.region) !== ((_auth$credentials2 = auth.credentials) === null || _auth$credentials2 === void 0 ? void 0 : _auth$credentials2.region);
      var isServiceNameChanged = isAuthTypeSigV4Unchanged && ((_formValues$auth$cred11 = formValues.auth.credentials) === null || _formValues$auth$cred11 === void 0 ? void 0 : _formValues$auth$cred11.service) !== ((_auth$credentials3 = auth.credentials) === null || _auth$credentials3 === void 0 ? void 0 : _auth$credentials3.service);
      var isRegisteredAuthCredentialChanged = _this.isRegisteredAuthCredentialUpdated();
      if (formValues.title !== title || formValues.description !== description || formValues.auth.type !== auth.type || isUsernameChanged || isRegionChanged || isServiceNameChanged || isRegisteredAuthCredentialChanged) {
        _this.setState({
          showUpdateOptions: true
        });
      } else {
        _this.setState({
          showUpdateOptions: false
        });
      }
    });
    _defineProperty(_assertThisInitialized(_this), "isRegisteredAuthCredentialUpdated", function () {
      var _auth$credentials4, _currentAuth$credenti;
      var auth = _this.props.existingDataSource.auth;
      var currentAuth = _this.state.auth;
      if (currentAuth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].NoAuth || currentAuth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].UsernamePasswordType || currentAuth.type === _types__WEBPACK_IMPORTED_MODULE_6__["AuthType"].SigV4) {
        return false;
      }
      var existingAuthCredentials = Object(_utils__WEBPACK_IMPORTED_MODULE_11__["extractRegisteredAuthTypeCredentials"])((_auth$credentials4 = auth === null || auth === void 0 ? void 0 : auth.credentials) !== null && _auth$credentials4 !== void 0 ? _auth$credentials4 : {}, currentAuth.type, _this.authenticationMethodRegistery);
      var registeredAuthCredentials = Object(_utils__WEBPACK_IMPORTED_MODULE_11__["extractRegisteredAuthTypeCredentials"])((_currentAuth$credenti = currentAuth === null || currentAuth === void 0 ? void 0 : currentAuth.credentials) !== null && _currentAuth$credenti !== void 0 ? _currentAuth$credenti : {}, currentAuth.type, _this.authenticationMethodRegistery);
      return !fast_deep_equal__WEBPACK_IMPORTED_MODULE_4___default()(existingAuthCredentials, registeredAuthCredentials);
    });
    _defineProperty(_assertThisInitialized(_this), "renderBottomBar", function () {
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
        onClick: function onClick() {
          return _this.resetFormValues();
        },
        "aria-describedby": "aria-describedby.countOfUnsavedSettings",
        "data-test-subj": "datasource-edit-cancelButton"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.editDataSource.cancelButtonLabel",
        defaultMessage: "Cancel changes"
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
        grow: false
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], {
        className: "mgtAdvancedSettingsForm__button",
        disabled: !_this.isFormValid(),
        color: "secondary",
        fill: true,
        size: "s",
        iconType: "check",
        isLoading: _this.state.isLoading,
        onClick: _this.onClickUpdateDataSource,
        "data-test-subj": "datasource-edit-saveButton"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
        id: "dataSourcesManagement.editDataSource.saveButtonLabel",
        defaultMessage: "Save changes"
      })))));
    });
    _defineProperty(_assertThisInitialized(_this), "renderContent", function () {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, _this.renderHeader(), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiForm"], {
        onChange: function onChange() {
          return _this.onChangeFormValues();
        },
        "data-test-subj": "data-source-edit"
      }, _this.renderConnectionDetailsSection(), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "m"
      }), _this.renderEndpointSection(), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "m"
      }), _this.renderAuthenticationSection()), _this.state.showUpdateOptions ? _this.renderBottomBar() : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "xl"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
        size: "xl"
      }));
    });
    _this.authenticationMethodRegistery = context.services.authenticationMethodRegistery;
    _this.authOptions = _this.authenticationMethodRegistery.getAllAuthenticationMethods().map(function (authMethod) {
      return authMethod.credentialSourceOption;
    });
    var initialSelectedAuthMethod = Object(_utils__WEBPACK_IMPORTED_MODULE_11__["getDefaultAuthMethod"])(_this.authenticationMethodRegistery);
    _this.state = {
      formErrorsByField: _objectSpread({}, _validation__WEBPACK_IMPORTED_MODULE_8__["defaultValidation"]),
      title: '',
      description: '',
      endpoint: '',
      auth: {
        type: initialSelectedAuthMethod === null || initialSelectedAuthMethod === void 0 ? void 0 : initialSelectedAuthMethod.name,
        credentials: _objectSpread({}, initialSelectedAuthMethod === null || initialSelectedAuthMethod === void 0 ? void 0 : initialSelectedAuthMethod.credentialFormField)
      },
      showUpdatePasswordModal: false,
      showUpdateAwsCredentialModal: false,
      showUpdateOptions: false,
      isLoading: false
    };
    return _this;
  }
  _createClass(EditDataSourceForm, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      this.setFormValuesForEditMode();
    }
  }, {
    key: "setFormValuesForEditMode",
    value: function setFormValuesForEditMode() {
      if (this.props.existingDataSource) {
        var _auth$credentials5;
        var _this$props$existingD4 = this.props.existingDataSource,
          title = _this$props$existingD4.title,
          description = _this$props$existingD4.description,
          endpoint = _this$props$existingD4.endpoint,
          auth = _this$props$existingD4.auth;
        var registeredAuthCredentials = Object(_utils__WEBPACK_IMPORTED_MODULE_11__["extractRegisteredAuthTypeCredentials"])((_auth$credentials5 = auth.credentials) !== null && _auth$credentials5 !== void 0 ? _auth$credentials5 : {}, auth.type, this.authenticationMethodRegistery);
        this.setState({
          title: title,
          description: description || '',
          endpoint: endpoint,
          auth: {
            type: auth.type,
            credentials: _objectSpread({}, registeredAuthCredentials)
          }
        });
      }
    }
  }, {
    key: "render",
    value: function render() {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, this.renderContent());
    }
  }]);
  return EditDataSourceForm;
}(react__WEBPACK_IMPORTED_MODULE_0___default.a.Component);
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
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */






var Header = function Header(_ref) {
  var showDeleteIcon = _ref.showDeleteIcon,
    isFormValid = _ref.isFormValid,
    onClickDeleteIcon = _ref.onClickDeleteIcon,
    onClickTestConnection = _ref.onClickTestConnection,
    onClickSetDefault = _ref.onClickSetDefault,
    dataSourceName = _ref.dataSourceName,
    isDefault = _ref.isDefault;
  /* State Variables */
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(false),
    _useState2 = _slicedToArray(_useState, 2),
    isDeleteModalVisible = _useState2[0],
    setIsDeleteModalVisible = _useState2[1];
  var _useState3 = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(isDefault),
    _useState4 = _slicedToArray(_useState3, 2),
    isDefaultDataSourceState = _useState4[0],
    setIsDefaultDataSourceState = _useState4[1];
  var changeTitle = Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4__["useOpenSearchDashboards"])().services.chrome.docTitle.change;
  changeTitle(dataSourceName);
  var setDefaultAriaLabel = _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.setDefaultDataSource', {
    defaultMessage: 'Set as a default Data Source.'
  });
  var renderDefaultIcon = function renderDefaultIcon() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonEmpty"], {
      onClick: function onClick() {
        onClickSetDefault();
        setIsDefaultDataSourceState(!isDefaultDataSourceState);
      },
      disabled: isDefaultDataSourceState,
      iconType: isDefaultDataSourceState ? 'starFilled' : 'starEmpty',
      "aria-label": setDefaultAriaLabel,
      "data-test-subj": "editSetDefaultDataSource"
    }, isDefaultDataSourceState ? 'Default' : 'Set as default');
  };
  var renderDeleteButton = function renderDeleteButton() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiToolTip"], {
      content: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.deleteThisDataSource', {
        defaultMessage: 'Delete this Data Source'
      })
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonIcon"], {
      color: "danger",
      "data-test-subj": "editDatasourceDeleteIcon",
      onClick: function onClick() {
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
      onCancel: function onCancel() {
        setIsDeleteModalVisible(false);
      },
      onConfirm: function onConfirm() {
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
  var renderTestConnectionButton = function renderTestConnectionButton() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], {
      type: "submit",
      fill: false,
      disabled: !isFormValid,
      onClick: function onClick() {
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
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */






var UpdateAwsCredentialModal = function UpdateAwsCredentialModal(_ref) {
  var region = _ref.region,
    service = _ref.service,
    handleUpdateAwsCredential = _ref.handleUpdateAwsCredential,
    closeUpdateAwsCredentialModal = _ref.closeUpdateAwsCredentialModal;
  /* State Variables */
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(''),
    _useState2 = _slicedToArray(_useState, 2),
    newAccessKey = _useState2[0],
    setNewAccessKey = _useState2[1];
  var _useState3 = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(true),
    _useState4 = _slicedToArray(_useState3, 2),
    isNewAccessKeyValid = _useState4[0],
    setIsNewAccessKeyValid = _useState4[1];
  var _useState5 = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(''),
    _useState6 = _slicedToArray(_useState5, 2),
    newSecretKey = _useState6[0],
    setNewSecretKey = _useState6[1];
  var _useState7 = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(true),
    _useState8 = _slicedToArray(_useState7, 2),
    isNewSecretKeyValid = _useState8[0],
    setIsNewSecretKeyValid = _useState8[1];
  var onClickUpdateAwsCredential = function onClickUpdateAwsCredential() {
    if (isFormValid()) {
      handleUpdateAwsCredential(newAccessKey, newSecretKey);
    }
  };
  var isFormValid = function isFormValid() {
    return !!(newAccessKey && newSecretKey);
  };
  var validateNewAccessKey = function validateNewAccessKey() {
    setIsNewAccessKeyValid(!!newAccessKey);
  };
  var validateNewSecretKey = function validateNewSecretKey() {
    setIsNewSecretKeyValid(!!newSecretKey);
  };
  var renderUpdateAwsCredentialModal = function renderUpdateAwsCredentialModal() {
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
    }, (_sigV4ServiceOptions$ = _data_source_management_public_types__WEBPACK_IMPORTED_MODULE_4__["sigV4ServiceOptions"].find(function (option) {
      return option.value === service;
    })) === null || _sigV4ServiceOptions$ === void 0 ? void 0 : _sigV4ServiceOptions$.text)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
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
      onChange: function onChange(e) {
        return setNewAccessKey(e.target.value);
      },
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
      onChange: function onChange(e) {
        return setNewSecretKey(e.target.value);
      },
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
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */





var UpdatePasswordModal = function UpdatePasswordModal(_ref) {
  var username = _ref.username,
    handleUpdatePassword = _ref.handleUpdatePassword,
    closeUpdatePasswordModal = _ref.closeUpdatePasswordModal;
  /* State Variables */
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(''),
    _useState2 = _slicedToArray(_useState, 2),
    newPassword = _useState2[0],
    setNewPassword = _useState2[1];
  var _useState3 = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(''),
    _useState4 = _slicedToArray(_useState3, 2),
    confirmNewPassword = _useState4[0],
    setConfirmNewPassword = _useState4[1];
  var _useState5 = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(true),
    _useState6 = _slicedToArray(_useState5, 2),
    isNewPasswordValid = _useState6[0],
    setIsNewPasswordValid = _useState6[1];
  var _useState7 = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])([]),
    _useState8 = _slicedToArray(_useState7, 2),
    isConfirmNewPasswordValid = _useState8[0],
    setIsConfirmNewPasswordValid = _useState8[1];
  var onClickUpdatePassword = function onClickUpdatePassword() {
    if (isFormValid()) {
      handleUpdatePassword(newPassword);
    }
  };
  var isFormValid = function isFormValid() {
    return !!(newPassword && confirmNewPassword && confirmNewPassword === newPassword);
  };
  var validateNewPassword = function validateNewPassword() {
    setIsNewPasswordValid(!!newPassword);
  };
  var validateConfirmNewPassword = function validateConfirmNewPassword() {
    var invalidReason = [];
    if (!confirmNewPassword) {
      invalidReason.push('');
    } else if (confirmNewPassword !== newPassword) {
      invalidReason.push(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('dataSourcesManagement.editDataSource.passwordNoMatch', {
        defaultMessage: 'Passwords do not match'
      }));
    }
    setIsConfirmNewPasswordValid(invalidReason);
  };
  var renderUpdatePasswordModal = function renderUpdatePasswordModal() {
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
      onChange: function onChange(e) {
        return setNewPassword(e.target.value);
      },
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
      onChange: function onChange(e) {
        return setConfirmNewPassword(e.target.value);
      },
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
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */













var defaultDataSource = {
  title: '',
  description: '',
  endpoint: '',
  auth: {
    type: _types__WEBPACK_IMPORTED_MODULE_11__["AuthType"].NoAuth,
    credentials: undefined
  }
};
var EditDataSource = function EditDataSource(props) {
  /* Initialization */
  var _useOpenSearchDashboa = Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6__["useOpenSearchDashboards"])().services,
    uiSettings = _useOpenSearchDashboa.uiSettings,
    savedObjects = _useOpenSearchDashboa.savedObjects,
    setBreadcrumbs = _useOpenSearchDashboa.setBreadcrumbs,
    http = _useOpenSearchDashboa.http,
    toasts = _useOpenSearchDashboa.notifications.toasts;
  var dataSourceID = props.match.params.id;

  /* State Variables */
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_1__["useState"])(defaultDataSource),
    _useState2 = _slicedToArray(_useState, 2),
    dataSource = _useState2[0],
    setDataSource = _useState2[1];
  var _useState3 = Object(react__WEBPACK_IMPORTED_MODULE_1__["useState"])([]),
    _useState4 = _slicedToArray(_useState3, 2),
    existingDatasourceNamesList = _useState4[0],
    setExistingDatasourceNamesList = _useState4[1];
  var _useState5 = Object(react__WEBPACK_IMPORTED_MODULE_1__["useState"])(false),
    _useState6 = _slicedToArray(_useState5, 2),
    isLoading = _useState6[0],
    setIsLoading = _useState6[1];

  /* Fetch data source by id*/
  Object(react_use__WEBPACK_IMPORTED_MODULE_2__["useEffectOnce"])(function () {
    _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            _context.next = 2;
            return fetchDataSourceDetailsByID();
          case 2:
          case "end":
            return _context.stop();
        }
      }, _callee);
    }))();
  });
  var fetchDataSourceDetailsByID = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
      var fetchDataSourceById, listOfDataSources;
      return _regeneratorRuntime().wrap(function _callee2$(_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            setIsLoading(true);
            _context2.prev = 1;
            _context2.next = 4;
            return Object(_utils__WEBPACK_IMPORTED_MODULE_7__["getDataSourceById"])(dataSourceID, savedObjects.client);
          case 4:
            fetchDataSourceById = _context2.sent;
            _context2.next = 7;
            return Object(_utils__WEBPACK_IMPORTED_MODULE_7__["getDataSources"])(savedObjects.client);
          case 7:
            listOfDataSources = _context2.sent;
            if (fetchDataSourceById) {
              setDataSource(fetchDataSourceById);
              setBreadcrumbs(Object(_breadcrumbs__WEBPACK_IMPORTED_MODULE_8__["getEditBreadcrumbs"])(fetchDataSourceById));
            }
            if (Array.isArray(listOfDataSources) && listOfDataSources.length) {
              setExistingDatasourceNamesList(listOfDataSources.map(function (datasource) {
                var _datasource$title;
                return (_datasource$title = datasource.title) === null || _datasource$title === void 0 ? void 0 : _datasource$title.toLowerCase();
              }));
            }
            _context2.next = 17;
            break;
          case 12:
            _context2.prev = 12;
            _context2.t0 = _context2["catch"](1);
            setDataSource(defaultDataSource);
            handleDisplayToastMessage({
              id: 'dataSourcesManagement.editDataSource.fetchDataSourceFailMsg',
              defaultMessage: 'Unable to find the Data Source.'
            });
            props.history.push('');
          case 17:
            _context2.prev = 17;
            setIsLoading(false);
            return _context2.finish(17);
          case 20:
          case "end":
            return _context2.stop();
        }
      }, _callee2, null, [[1, 12, 17, 20]]);
    }));
    return function fetchDataSourceDetailsByID() {
      return _ref2.apply(this, arguments);
    };
  }();
  var handleSetDefault = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
      return _regeneratorRuntime().wrap(function _callee3$(_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            _context3.next = 2;
            return uiSettings.set('defaultDataSource', dataSourceID);
          case 2:
          case "end":
            return _context3.stop();
        }
      }, _callee3);
    }));
    return function handleSetDefault() {
      return _ref3.apply(this, arguments);
    };
  }();
  var isDefaultDataSource = uiSettings.get('defaultDataSource', null) === dataSourceID;

  /* Handle submit - create data source*/
  var handleSubmit = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee4(attributes) {
      return _regeneratorRuntime().wrap(function _callee4$(_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            _context4.next = 2;
            return Object(_utils__WEBPACK_IMPORTED_MODULE_7__["updateDataSourceById"])(savedObjects.client, dataSourceID, attributes);
          case 2:
            _context4.next = 4;
            return fetchDataSourceDetailsByID();
          case 4:
          case "end":
            return _context4.stop();
        }
      }, _callee4);
    }));
    return function handleSubmit(_x) {
      return _ref4.apply(this, arguments);
    };
  }();
  var handleDisplayToastMessage = function handleDisplayToastMessage(_ref5) {
    var id = _ref5.id,
      defaultMessage = _ref5.defaultMessage,
      success = _ref5.success;
    if (success) {
      toasts.addSuccess(_osd_i18n__WEBPACK_IMPORTED_MODULE_4__["i18n"].translate(id, {
        defaultMessage: defaultMessage
      }));
    } else {
      toasts.addWarning(_osd_i18n__WEBPACK_IMPORTED_MODULE_4__["i18n"].translate(id, {
        defaultMessage: defaultMessage
      }));
    }
  };

  /* Handle delete - data source*/
  var handleDelete = /*#__PURE__*/function () {
    var _ref6 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee5() {
      return _regeneratorRuntime().wrap(function _callee5$(_context5) {
        while (1) switch (_context5.prev = _context5.next) {
          case 0:
            setIsLoading(true);
            _context5.prev = 1;
            _context5.next = 4;
            return Object(_utils__WEBPACK_IMPORTED_MODULE_7__["deleteDataSourceById"])(props.match.params.id, savedObjects.client);
          case 4:
            props.history.push('');
            _context5.next = 11;
            break;
          case 7:
            _context5.prev = 7;
            _context5.t0 = _context5["catch"](1);
            setIsLoading(false);
            handleDisplayToastMessage({
              id: 'dataSourcesManagement.editDataSource.deleteDataSourceFailMsg',
              defaultMessage: 'Unable to delete the Data Source due to some errors. Please try it again.'
            });
          case 11:
          case "end":
            return _context5.stop();
        }
      }, _callee5, null, [[1, 7]]);
    }));
    return function handleDelete() {
      return _ref6.apply(this, arguments);
    };
  }();

  /* Handle Test connection */
  var handleTestConnection = /*#__PURE__*/function () {
    var _ref7 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee6(attributes) {
      return _regeneratorRuntime().wrap(function _callee6$(_context6) {
        while (1) switch (_context6.prev = _context6.next) {
          case 0:
            _context6.next = 2;
            return Object(_utils__WEBPACK_IMPORTED_MODULE_7__["testConnection"])(http, attributes, dataSourceID);
          case 2:
          case "end":
            return _context6.stop();
        }
      }, _callee6);
    }));
    return function handleTestConnection(_x2) {
      return _ref7.apply(this, arguments);
    };
  }();

  /* Render the edit wizard */
  var renderContent = function renderContent() {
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
var EditDataSourceWithRouter = Object(react_router_dom__WEBPACK_IMPORTED_MODULE_0__["withRouter"])(EditDataSource);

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



var LoadingMask = function LoadingMask() {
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




var defaultValidation = {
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
var isTitleValid = function isTitleValid(title, existingDatasourceNamesList, existingTitle) {
  var _title$trim;
  var isValid = {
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
var performDataSourceFormValidation = function performDataSourceFormValidation(formValues, existingDatasourceNamesList, existingTitle, authenticationMethodRegistery) {
  var _formValues$auth, _formValues$auth2, _formValues$auth3;
  /* Title validation */
  var titleValid = isTitleValid(formValues === null || formValues === void 0 ? void 0 : formValues.title, existingDatasourceNamesList, existingTitle);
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
    var registeredCredentials = Object(_utils__WEBPACK_IMPORTED_MODULE_1__["extractRegisteredAuthTypeCredentials"])((_formValues$auth$cred7 = formValues === null || formValues === void 0 || (_formValues$auth4 = formValues.auth) === null || _formValues$auth4 === void 0 ? void 0 : _formValues$auth4.credentials) !== null && _formValues$auth$cred7 !== void 0 ? _formValues$auth$cred7 : {}, (_formValues$auth$type = formValues === null || formValues === void 0 || (_formValues$auth5 = formValues.auth) === null || _formValues$auth5 === void 0 ? void 0 : _formValues$auth5.type) !== null && _formValues$auth$type !== void 0 ? _formValues$auth$type : '', authenticationMethodRegistery);
    for (var _i = 0, _Object$values = Object.values(registeredCredentials); _i < _Object$values.length; _i++) {
      var credentialValue = _Object$values[_i];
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
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */









function mountManagementSection(_x, _x2, _x3) {
  return _mountManagementSection.apply(this, arguments);
}
function _mountManagementSection() {
  _mountManagementSection = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(getStartServices, params, authMethodsRegistry) {
    var _yield$getStartServic, _yield$getStartServic2, _yield$getStartServic3, chrome, application, savedObjects, uiSettings, notifications, overlays, http, docLinks, deps;
    return _regeneratorRuntime().wrap(function _callee$(_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.next = 2;
          return getStartServices();
        case 2:
          _yield$getStartServic = _context.sent;
          _yield$getStartServic2 = _slicedToArray(_yield$getStartServic, 1);
          _yield$getStartServic3 = _yield$getStartServic2[0];
          chrome = _yield$getStartServic3.chrome;
          application = _yield$getStartServic3.application;
          savedObjects = _yield$getStartServic3.savedObjects;
          uiSettings = _yield$getStartServic3.uiSettings;
          notifications = _yield$getStartServic3.notifications;
          overlays = _yield$getStartServic3.overlays;
          http = _yield$getStartServic3.http;
          docLinks = _yield$getStartServic3.docLinks;
          deps = {
            chrome: chrome,
            application: application,
            savedObjects: savedObjects,
            uiSettings: uiSettings,
            notifications: notifications,
            overlays: overlays,
            http: http,
            docLinks: docLinks,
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
          return _context.abrupt("return", function () {
            chrome.docTitle.reset();
            react_dom__WEBPACK_IMPORTED_MODULE_2___default.a.unmountComponentAtNode(params.element);
          });
        case 16:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return _mountManagementSection.apply(this, arguments);
}

/***/ })

}]);
//# sourceMappingURL=dataSourceManagement.chunk.1.js.map