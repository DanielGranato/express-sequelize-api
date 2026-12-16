# Express + Sequelize + SQLite API

REST API for a course platform, built in two study stages:

1. **Course 1 — API with Node.js, Express and Sequelize:** the project foundation (models, migrations, seeders, associations, services and controllers).
2. **Course 2 — Sequelize II:** the evolution of the API with new business rules (in progress, on the `feat/sequelize-ii` branch).

The project follows the Alura course material lesson by lesson, with a few adaptations (described in the sections below).

## Tech stack

- Node.js (CommonJS)
- Express
- Sequelize + sequelize-cli
- SQLite

## Getting started

```bash
npm install

# create the tables
npx sequelize-cli db:migrate

# populate the database (people, categories, courses and enrollments)
npx sequelize-cli db:seed:all

# start the server at http://localhost:3000
npm run dev
```

The database file (`*.sqlite`) is not tracked by Git. Anyone cloning the project must run `db:migrate` and `db:seed:all` to recreate it.

Useful commands:

| Command | What it does |
|---|---|
| `npx sequelize-cli db:migrate:undo` | reverts the last migration |
| `npx sequelize-cli db:seed --seed <file>` | runs a single seeder |
| `npx sequelize-cli db:seed:undo:all` | reverts all seeders (deletes the data) |

> `db:seed:all` has no protection against repetition: running it twice duplicates the records. To start over, undo the seeders first.

## Data model

See [arquivos-base/entidades.png](arquivos-base/entidades.png).

- **pessoas** (people): `nome`, `email`, `cpf`, `ativo`, `role` (student or teacher)
- **categorias** (categories): `titulo`
- **cursos** (courses): `titulo`, `descricao`, `data_inicio`, `categoria_id`, `docente_id`
- **matriculas** (enrollments): `status`, `estudante_id`, `curso_id`

Relationships:

- a category has many courses;
- a person (teacher) teaches many courses;
- a person (student) has many enrollments;
- a course has many enrollments.

Foreign keys are required and use `onDelete: 'RESTRICT'`.

## Folder structure

```
src/
├── app.js                  # creates the Express app and registers the routes
├── routes/                 # routes (index.js registers all of them)
├── controllers/            # receive the request and send the response
├── services/               # data access, using the models
└── database/
    ├── config/             # config.json (connection per environment)
    ├── migrations/         # table creation and changes
    ├── models/             # Sequelize models + associations
    ├── seeders/            # initial data
    └── storage/            # SQLite database file (not tracked by Git)
arquivos-base/              # course material (diagram, base seeders, requirements)
```

The `src/database/` folder came from the course 2 refactor. In course 1, config, migrations, models and seeders lived directly under `src/`. The `.sequelizerc` file tells sequelize-cli where each folder is.

## Layered architecture

Each layer talks only to its neighbor:

```
route → controller → service → model → database
```

- **Route:** maps a URL to a controller method.
- **Controller:** reads `req.params` and `req.body`, calls the service and responds with the status code and JSON.
- **Service:** the only layer that uses the models (`database.Pessoa`, etc.).
- **Model:** talks to the table.

### Generic classes (inheritance)

The CRUD is written only once, in the parent classes:

- [Services.js](src/services/Services.js): receives the model name in its constructor and implements `pegaTodosOsRegistros`, `pegaUmRegistroPorId`, `criaRegistro`, `atualizaRegistro` and `excluiRegistro`.
- [Controller.js](src/controllers/Controller.js): receives the service in its constructor and implements `pegaTodos`, `pegaUmPorId`, `criaNovo`, `atualiza` and `exclui`.

Each entity has a small child class that only tells the parent which model or service to use:

```js
class CursoServices extends Services {
  constructor() { super('Curso'); }
}
```

An entity-specific method (for example, a student's enrollments) goes into the child class.

### Sequelize mixins

When you define an association with an alias, Sequelize creates methods on the instances. With `Pessoa.hasMany(models.Matricula, { as: 'aulasMatriculadas' })`, the method `estudante.getAulasMatriculadas()` exists without anyone writing it. It powers the nested enrollment routes.

## Routes

Each resource has a full CRUD:

| Method | Route |
|---|---|
| GET | `/resource` |
| GET | `/resource/:id` |
| POST | `/resource` |
| PUT | `/resource/:id` |
| DELETE | `/resource/:id` |

Resources: `pessoas`, `categorias`, `cursos` and `matriculas`.

Nested routes:

| Method | Route | What it does |
|---|---|---|
| GET | `/pessoas/:estudante_id/matriculas` | lists the student's confirmed enrollments (`status: 'matriculado'`) |
| GET | `/pessoas/:estudante_id/matriculas/todos` | lists all the student's enrollments, any status |
| GET | `/pessoas/:estudante_id/matriculas/confirmadas` | confirmed enrollments with the total: `{ count, rows }` (latest first, 2 per page) |
| GET | `/pessoas/:estudante_id/matriculas/:id` | one enrollment (must belong to that student) |
| POST | `/pessoas/:estudante_id/matriculas` | enrolls the student (`estudante_id` comes from the URL) |
| PUT | `/pessoas/:estudante_id/matriculas/:id` | updates an enrollment (must belong to that student) |
| DELETE | `/pessoas/:estudante_id/matriculas/:id` | deletes an enrollment (soft delete) |

Other routes:

| Method | Route | What it does |
|---|---|---|
| GET | `/cursos?data_inicial=YYYY-MM-DD&data_final=YYYY-MM-DD` | lists courses by start date range (both filters are optional) |
| PUT | `/pessoas/:estudante_id/cancela` | deactivates the student and cancels all their enrollments (one transaction) |
| GET | `/pessoas/matriculas/lotadas` | courses that reached the enrollment limit, as `[{ curso_id, count }]` (limit: 2) |

`GET /pessoas/todos` lists all people, active and inactive. The plain `GET /pessoas` returns only active ones.

Responses: 200 on success, 201 on creation, 404 when the id does not exist and 500 on error.

## Evolution: from course 1 to course 2

Course 2 starts from this foundation and adds rules requested by a "client". The requirements are in [arquivos-base/requisitos.md](arquivos-base/requisitos.md).

| # | Requirement | Sequelize feature | Status |
|---|---|---|---|
| 1 | People and other records must not be permanently deleted | soft delete (`paranoid` + `deletedAt`) | done (lesson 1) |
| 2 | The people list shows only active users | `defaultScope` and `scopes` | done (lesson 2) |
| 3 | Validate email and other data on the back end | `validate` in the models | done (lesson 2) |
| 4 | Query a student's confirmed enrollments | association `scope` and `findAndCountAll` | done (lessons 3 and 4) |
| 5 | Query courses by date range | `Op.gte` and `Op.lte` | done (lesson 4) |
| 6 | Find out which courses are full | `group`, `having` and counting | done (lesson 4) |
| 7 | Deactivating a student cancels their enrollments | transaction | done (lesson 5) |

### What changed in lesson 1

- **`src/database/` folder:** config, migrations, models, seeders and the database file were gathered in one place, and `.sequelizerc` was updated.
- **Soft delete:** four `addcolumn-*` migrations add `deletedAt`, and the four models got `paranoid: true`. `DELETE` now fills `deletedAt` instead of removing the row, and queries ignore the "deleted" records.
- **`matriculas` table:** renamed to the plural, like the others.

### What changed in lesson 2

- **Scopes:** `Pessoa` now has a `defaultScope` (`ativo: true`), so every query returns only active people. A named scope, `todosOsRegistros`, removes that filter. It is used by the new `GET /pessoas/todos` route (placed before `/pessoas/:id` so "todos" is not read as an id).
- **Model validations:** `nome` must have 3 to 30 characters, `email` must be a valid email, and `cpf` goes through a custom validator ([validaCpfHelper.js](src/utils/validaCpfHelper.js)). Invalid data is rejected before reaching the database.
- **Side effect of the default scope:** an inactive person is also not found by `GET /pessoas/:id` (404), and does not appear in `include` queries.

### What changed in lesson 3

- **Two associations for the same relationship:** `Pessoa` now has `aulasMatriculadas` (with `scope: { status: 'matriculado' }`, so only confirmed enrollments) and `todasAsMatriculas` (no filter). Each one generates its own mixin: `getAulasMatriculadas()` and `getTodasAsMatriculas()`. This replaced the single `matriculas` alias.
- **Full CRUD for a student's enrollments:** new nested routes to read, update and delete one enrollment.
- **Routes with several params:** `Controller.pegaUm` and `Controller.atualiza` now build the `where` from all route params, converted to numbers by [conversorDeStringHelper.js](src/utils/conversorDeStringHelper.js). So `PUT /pessoas/2/matriculas/1` only updates enrollment 1 if it belongs to student 2.
- `Services` gained `pegaUmRegistro(where)`, and `atualizaRegistro` now takes a `where` instead of an `id`.

### What changed in lesson 4

- **Filter by date range:** `GET /cursos` accepts `data_inicial` and `data_final`. The controller builds a `where` with `Op.gte` and `Op.lte`, and `Services.pegaTodosOsRegistros` now accepts an optional `where`.
- **`findAndCountAll`:** the new `Services.pegaEContaRegistros(options)` returns `{ count, rows }` (total and page). It is used by the confirmed-enrollments route, with `limit` and `order`.
- **Full courses:** counts confirmed enrollments per course with `group` and `having` and lists the courses that reached the limit (2, fixed in the controller).

### What changed in lesson 5

- **Transaction:** `PUT /pessoas/:estudante_id/cancela` sets `ativo: false` on the student and `status: 'cancelado'` on all their enrollments. Both updates run inside `sequelize.transaction(...)` ([PessoaServices.js](src/services/PessoaServices.js)): if the second one fails, the first is rolled back, so the data never ends up half-changed.
- `Services.atualizaRegistro` accepts an optional third parameter, the transaction, which is passed to the `update`.
- `PessoaServices` now holds a `Services('Matricula')` to change enrollments together with the person.
- With this, all 7 client requirements are done.

### Things to keep in mind

- Because of the default scope (`ativo: true`), an inactive person cannot be updated: `PUT /pessoas/:id` with `{ "ativo": true }` returns 404, so there is no way to reactivate a student through the API yet.

- An invalid date in `GET /cursos` (for example `?data_inicial=abc`) is not rejected: it returns 200 with an empty list and a deprecation warning in the console.
- The page size (2) of the confirmed-enrollments route and the course limit (2) are fixed numbers in the code.
- `DELETE /pessoas/:estudante_id/matriculas/:id` only uses the `id`: it deletes the enrollment even if it belongs to another student. `GET` and `PUT` already check both ids.

- With soft delete, the foreign keys' `onDelete: 'RESTRICT'` is no longer triggered, because nothing is really deleted. It is possible to (logically) delete a teacher who still has courses.
- Some parts of the course material are simplified, such as CPF validation, which only checks the length (11 characters). They will be improved when they appear in the lessons.

### Ideas for later

- Unique `email` and `cpf`, to prevent duplicates.
- Clearer error responses (400 and 409 instead of 500).
- Seeders that can run more than once without duplicating data.
