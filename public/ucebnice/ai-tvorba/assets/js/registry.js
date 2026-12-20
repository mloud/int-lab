/* ==========================================================================
   Centrální registr metod učebnice „Tvorba aplikací s AI“
   Každá metoda leží ve vlastní podsložce metody/<id>/{meta,sablony,export}.js
   a sama se sem zaregistruje — funguje 100% offline i přes file:// (bez CORS).
   ========================================================================== */

(function (global) {
  'use strict';

  var methodOrder = [];
  var methodsById = {};

  function ensureMethod(id) {
    if (!methodsById[id]) {
      methodsById[id] = {
        id: id,
        meta: null,
        apps: [],
        customProject: null,
        exportGuide: null
      };
      methodOrder.push(id);
    }
    return methodsById[id];
  }

  global.AiTvorbaRegistry = {
    registerMeta: function (id, meta) {
      var m = ensureMethod(id);
      m.meta = meta;
    },

    registerTemplates: function (id, payload) {
      var m = ensureMethod(id);
      m.apps = Array.isArray(payload.apps) ? payload.apps : [];
      m.customProject = payload.customProject || null;
    },

    registerExport: function (id, exportGuide) {
      var m = ensureMethod(id);
      m.exportGuide = exportGuide;
    },

    getMethods: function () {
      return methodOrder
        .map(function (id) { return methodsById[id]; })
        .filter(function (m) { return Boolean(m && m.meta); });
    },

    getMethod: function (id) {
      return methodsById[id] || null;
    }
  };
})(window);
