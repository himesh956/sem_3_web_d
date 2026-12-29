const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { schema, root } = require("./schema");

const app = express();
const PORT = 4001;

app.use(
  "/graphql",
  graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
  })
);

app.listen(PORT, () => {
  console.log("Railway GraphQL API running at http://localhost:" + PORT + "/graphql");
  console.log("GraphiQL is enabled, open the URL above in the browser");
});
