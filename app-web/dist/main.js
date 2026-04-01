"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const node_path_1 = require("node:path");
const app_module_1 = require("./app.module");
const express_ejs_layouts_1 = __importDefault(require("express-ejs-layouts"));
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useStaticAssets((0, node_path_1.join)(__dirname, '..', 'public'));
    app.setBaseViewsDir((0, node_path_1.join)(__dirname, '..', 'views'));
    app.setViewEngine('ejs');
    app.use(express_ejs_layouts_1.default);
    app.set('layout', 'layouts/main-bootstrap');
    await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
//# sourceMappingURL=main.js.map