"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const history_controller_1 = require("../controllers/history.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = express_1.default.Router();
router.get('/', auth_middleware_1.authenticate, history_controller_1.getHistory);
router.post('/', auth_middleware_1.authenticate, history_controller_1.addHistory);
router.delete('/:id', auth_middleware_1.authenticate, history_controller_1.deleteHistory);
exports.default = router;
