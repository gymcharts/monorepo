// Metro config para monorepo con paquetes locales en TypeScript
const { getDefaultConfig } = require("expo/metro-config");
const path = require("path");

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, "../..");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(projectRoot);

config.watchFolders = [workspaceRoot];

config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, "node_modules"),
  path.resolve(workspaceRoot, "node_modules"),
];

config.resolver.disableHierarchicalLookup = true;

// Permitir importar TypeScript desde packages sin compilar
config.resolver.sourceExts.push("cjs");

// Redirigir solicitudes del dev server para /assets/icon.png -> /assets/images/icon.png
config.server = {
  ...config.server,
  enhanceMiddleware: (middleware) => {
    return (req, res, next) => {
      if (req?.url === "/assets/icon.png") {
        req.url = "/assets/images/icon.png";
      }
      return middleware(req, res, next);
    };
  },
};

module.exports = config;
