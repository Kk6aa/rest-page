/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/about.js"
/*!**********************!*\
  !*** ./src/about.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   aboutUS: () => (/* binding */ aboutUS)\n/* harmony export */ });\nconst content = document.getElementById(\"content\")\n\nfunction aboutUS() {\n\n        const div = document.createElement(\"div\");\n        div.classList.add(\"container\");\n        content.appendChild(div)\n\n        const headerText = document.createElement(\"h1\");\n        headerText.textContent = \"About the restuarant\";\n        headerText.classList.add(\"headertext\");\n        div.appendChild(headerText);\n\n        const para = document.createElement(\"p\");\n        para.textContent = \"At Ahmed's Heaven, our mission is simple: to create unforgettable dining experiences for every guest. Founded with a passion for global cuisines and a love for fresh, high-quality ingredients, we bring together flavors from around the world under one roof. Our chefs craft each dish with care, and our team is dedicated to making every visit warm, welcoming, and memorable. Whether you’re celebrating a special occasion or just grabbing a bite, Flavor Haven is your destination for delicious food and exceptional service.\"\n        para.classList.add(\"para\");\n        div.appendChild(para);\n}\n\n//# sourceURL=webpack://rest-page/./src/about.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _pageload__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./pageload */ \"./src/pageload.js\");\n/* harmony import */ var _about__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./about */ \"./src/about.js\");\n/* harmony import */ var _menu__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./menu */ \"./src/menu.js\");\n\n\n\n\nconst  homeBtn = document.querySelector(\".home-btn\");\nconst aboutBtn = document.querySelector(\".about-btn\");\nconst menuBtn = document.querySelector(\".menu-btn\");\n\n(0,_pageload__WEBPACK_IMPORTED_MODULE_0__.pageLoad)()\n\n\n\nhomeBtn.addEventListener(\"click\", () => {\n    ;(0,_pageload__WEBPACK_IMPORTED_MODULE_0__.pageLoad)();\n})\n\naboutBtn.addEventListener(\"click\", () => {\n    ;(0,_about__WEBPACK_IMPORTED_MODULE_1__.aboutUS)();\n})\n\nmenuBtn.addEventListener(\"click\", () => {\n    ;(0,_menu__WEBPACK_IMPORTED_MODULE_2__.menu)();\n})\n\n//# sourceURL=webpack://rest-page/./src/index.js?\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   menu: () => (/* binding */ menu)\n/* harmony export */ });\n/* harmony import */ var _assets_dolma_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./assets/dolma.jpg */ \"./src/assets/dolma.jpg\");\n/* harmony import */ var _assets_burger_jpg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./assets/burger.jpg */ \"./src/assets/burger.jpg\");\n/* harmony import */ var _assets_hotdog_jpg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./assets/hotdog.jpg */ \"./src/assets/hotdog.jpg\");\n\n\n\nconst content = document.getElementById(\"content\")\n\nconst cuis = [\n    {\n        image: _assets_dolma_jpg__WEBPACK_IMPORTED_MODULE_0__,\n        name: \"dolma\",\n        desc: \"Cuisine description: Dolma, a beloved Iraqi dish, features grape leaves and vegetables stuffed with spiced rice and meat, slow-cooked in a rich tomato sauce\"\n    },\n    {\n        image: _assets_burger_jpg__WEBPACK_IMPORTED_MODULE_1__,\n        name: \"Burger\",\n        desc: \"Cuisine description: Burger, a beloved global dish, features meat and buns stuffed with cheese\"\n    },\n    {\n        image: _assets_hotdog_jpg__WEBPACK_IMPORTED_MODULE_2__,\n        name: \"hotDog\",\n        desc: \"Cuisine description: Zinger is a crispy, golden fried chicken fillet served in a soft bun with fresh toppings and a burst of spicy flavor\"\n    }\n]\n\nfunction menu(){\n\n        const contentContainer = document.createElement(\"div\");\n        contentContainer.classList.add(\"contentcontainer\");\n        content.appendChild(contentContainer);\n\n        const headerText = document.createElement(\"h1\");\n        headerText.textContent = \"Our Menu\";\n        headerText.classList.add(\"headertext\");\n        contentContainer.appendChild(headerText);\n\n        cuis.forEach((dish) => {\n\n            const card = document.createElement(\"div\");\n            card.classList.add(\"card\");\n\n            const img = document.createElement(\"img\");\n            img.classList.add(\"cardimg\");\n            img.src = dish.image;\n            card.appendChild(img);\n\n            const title = document.createElement(\"h1\");\n            title.classList.add(\"cardtitle\");\n            title.textContent = dish.name;\n            card.appendChild(title);\n\n            const para = document.createElement(\"p\");\n            para.classList.add(\"cardpara\");\n            para.textContent = dish.desc;\n            card.appendChild(para);\n\n            contentContainer.appendChild(card);\n        })\n\n}\n\n\n//# sourceURL=webpack://rest-page/./src/menu.js?\n}");

/***/ },

/***/ "./src/pageload.js"
/*!*************************!*\
  !*** ./src/pageload.js ***!
  \*************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   pageLoad: () => (/* binding */ pageLoad)\n/* harmony export */ });\n/* harmony import */ var _assets_heroRest_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./assets/heroRest.jpg */ \"./src/assets/heroRest.jpg\");\n\nconst content = document.getElementById(\"content\")\n\n function pageLoad() {\n    document.addEventListener(\"DOMContentLoaded\", () => {\n\n        const img = document.createElement(\"img\");\n        img.src = _assets_heroRest_jpg__WEBPACK_IMPORTED_MODULE_0__;\n        img.classList.add(\"heroimg\")\n        content.appendChild(img);\n\n        const headertext = document.createElement(\"h1\");\n        headertext.textContent = \"Ahmed's Restuarant\";\n        headertext.classList.add(\"headertext\");\n        content.appendChild(headertext)\n\n        const para = document.createElement(\"p\")\n        para.textContent = \"The Best Food You Will Ever Taste!\";\n        para.classList.add(\"para\");\n        content.appendChild(para);\n    })\n}\n\n//# sourceURL=webpack://rest-page/./src/pageload.js?\n}");

/***/ },

/***/ "./src/assets/burger.jpg"
/*!*******************************!*\
  !*** ./src/assets/burger.jpg ***!
  \*******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"53b682a232b71152bddb.jpg\";\n\n//# sourceURL=webpack://rest-page/./src/assets/burger.jpg?\n}");

/***/ },

/***/ "./src/assets/dolma.jpg"
/*!******************************!*\
  !*** ./src/assets/dolma.jpg ***!
  \******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"c4d89acd4cc5c495c89f.jpg\";\n\n//# sourceURL=webpack://rest-page/./src/assets/dolma.jpg?\n}");

/***/ },

/***/ "./src/assets/heroRest.jpg"
/*!*********************************!*\
  !*** ./src/assets/heroRest.jpg ***!
  \*********************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"ce897e742c6f0aead5b8.jpg\";\n\n//# sourceURL=webpack://rest-page/./src/assets/heroRest.jpg?\n}");

/***/ },

/***/ "./src/assets/hotdog.jpg"
/*!*******************************!*\
  !*** ./src/assets/hotdog.jpg ***!
  \*******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"24287fe6af28e8029dd6.jpg\";\n\n//# sourceURL=webpack://rest-page/./src/assets/hotdog.jpg?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;