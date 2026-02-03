const express = require("express");
const { body, param } = require("express-validator");
const taskController = require("../controllers/taskController");
const auth = require("../middleware/auth");

const router = express.Router();

router.use(auth);

/**
 * @openapi
 * /api/v1/tasks:
 *   post:
 *     summary: Create a task
 *     tags:
 *       - Tasks
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title]
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [todo, in-progress, done]
 *     responses:
 *       201:
 *         description: Task created
 */

router.post(
  "/",
  [
    body("title").trim().notEmpty().withMessage("Title is required"),
    body("status")
      .optional()
      .isIn(["todo", "in-progress", "done"])
      .withMessage("Invalid status")
  ],
  taskController.createTask
);

/**
 * @openapi
 * /api/v1/tasks:
 *   get:
 *     summary: List tasks (admin sees all, user sees own)
 *     tags:
 *       - Tasks
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Task list
 */
router.get("/", taskController.getTasks);

/**
 * @openapi
 * /api/v1/tasks/{id}:
 *   get:
 *     summary: Get task by id
 *     tags:
 *       - Tasks
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task
 *       404:
 *         description: Task not found
 */
router.get(
  "/:id",
  [param("id").isMongoId().withMessage("Invalid task id")],
  taskController.getTaskById
);

/**
 * @openapi
 * /api/v1/tasks/{id}:
 *   put:
 *     summary: Update a task
 *     tags:
 *       - Tasks
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [todo, in-progress, done]
 *     responses:
 *       200:
 *         description: Task updated
 */
router.put(
  "/:id",
  [
    param("id").isMongoId().withMessage("Invalid task id"),
    body("title").optional().trim().notEmpty(),
    body("status")
      .optional()
      .isIn(["todo", "in-progress", "done"])
      .withMessage("Invalid status")
  ],
  taskController.updateTask
);

/**
 * @openapi
 * /api/v1/tasks/{id}:
 *   delete:
 *     summary: Delete a task
 *     tags:
 *       - Tasks
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task deleted
 */
router.delete(
  "/:id",
  [param("id").isMongoId().withMessage("Invalid task id")],
  taskController.deleteTask
);

module.exports = router;
