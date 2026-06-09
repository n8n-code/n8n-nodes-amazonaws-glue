# @n8n-dev/n8n-nodes-amazonaws-glue

![amazonaws-glue Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-amazonaws-glue.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-amazonaws-glue)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing amazonaws-glue API integrations by hand.**

Every time you connect n8n to amazonaws-glue, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to amazonaws-glue took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Default**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-amazonaws-glue
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-amazonaws-glue`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **amazonaws-glue API** → paste your API key
3. Drag the **amazonaws-glue** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Default</b> (202 operations)</summary>

- Post Batch Create Partition
- Post Batch Delete Connection
- Post Batch Delete Partition
- Post Batch Delete Table
- Post Batch Delete Table Version
- Post Batch Get Blueprints
- Post Batch Get Crawlers
- Post Batch Get Custom Entity Types
- Post Batch Get Data Quality Result
- Post Batch Get Dev Endpoints
- Post Batch Get Jobs
- Post Batch Get Partition
- Post Batch Get Triggers
- Post Batch Get Workflows
- Post Batch Stop Job Run
- Post Batch Update Partition
- Post Cancel Data Quality Rule Recommendation Run
- Post Cancel Data Quality Ruleset Evaluation Run
- Post Cancel ML Task Run
- Post Cancel Statement
- Post Check Schema Version Validity
- Post Create Blueprint
- Post Create Classifier
- Post Create Connection
- Post Create Crawler
- Post Create Custom Entity Type
- Post Create Data Quality Ruleset
- Post Create Database
- Post Create Dev Endpoint
- Post Create Job
- Post Create ML Transform
- Post Create Partition
- Post Create Partition Index
- Post Create Registry
- Post Create Schema
- Post Create Script
- Post Create Security Configuration
- Post Create Session
- Post Create Table
- Post Create Trigger
- Post Create User Defined Function
- Post Create Workflow
- Post Delete Blueprint
- Post Delete Classifier
- Post Delete Column Statistics For Partition
- Post Delete Column Statistics For Table
- Post Delete Connection
- Post Delete Crawler
- Post Delete Custom Entity Type
- Post Delete Data Quality Ruleset
- Post Delete Database
- Post Delete Dev Endpoint
- Post Delete Job
- Post Delete ML Transform
- Post Delete Partition
- Post Delete Partition Index
- Post Delete Registry
- Post Delete Resource Policy
- Post Delete Schema
- Post Delete Schema Versions
- Post Delete Security Configuration
- Post Delete Session
- Post Delete Table
- Post Delete Table Version
- Post Delete Trigger
- Post Delete User Defined Function
- Post Delete Workflow
- Post Get Blueprint
- Post Get Blueprint Run
- Post Get Blueprint Runs
- Post Get Catalog Import Status
- Post Get Classifier
- Post Get Classifiers
- Post Get Column Statistics For Partition
- Post Get Column Statistics For Table
- Post Get Connection
- Post Get Connections
- Post Get Crawler
- Post Get Crawler Metrics
- Post Get Crawlers
- Post Get Custom Entity Type
- Post Get Data Catalog Encryption Settings
- Post Get Data Quality Result
- Post Get Data Quality Rule Recommendation Run
- Post Get Data Quality Ruleset
- Post Get Data Quality Ruleset Evaluation Run
- Post Get Database
- Post Get Databases
- Post Get Dataflow Graph
- Post Get Dev Endpoint
- Post Get Dev Endpoints
- Post Get Job
- Post Get Job Bookmark
- Post Get Job Run
- Post Get Job Runs
- Post Get Jobs
- Post Get ML Task Run
- Post Get ML Task Runs
- Post Get ML Transform
- Post Get ML Transforms
- Post Get Mapping
- Post Get Partition
- Post Get Partition Indexes
- Post Get Partitions
- Post Get Plan
- Post Get Registry
- Post Get Resource Policies
- Post Get Resource Policy
- Post Get Schema
- Post Get Schema By Definition
- Post Get Schema Version
- Post Get Schema Versions Diff
- Post Get Security Configuration
- Post Get Security Configurations
- Post Get Session
- Post Get Statement
- Post Get Table
- Post Get Table Version
- Post Get Table Versions
- Post Get Tables
- Post Get Tags
- Post Get Trigger
- Post Get Triggers
- Post Get Unfiltered Partition Metadata
- Post Get Unfiltered Partitions Metadata
- Post Get Unfiltered Table Metadata
- Post Get User Defined Function
- Post Get User Defined Functions
- Post Get Workflow
- Post Get Workflow Run
- Post Get Workflow Run Properties
- Post Get Workflow Runs
- Post Import Catalog To Glue
- Post List Blueprints
- Post List Crawlers
- Post List Crawls
- Post List Custom Entity Types
- Post List Data Quality Results
- Post List Data Quality Rule Recommendation Runs
- Post List Data Quality Ruleset Evaluation Runs
- Post List Data Quality Rulesets
- Post List Dev Endpoints
- Post List Jobs
- Post List ML Transforms
- Post List Registries
- Post List Schema Versions
- Post List Schemas
- Post List Sessions
- Post List Statements
- Post List Triggers
- Post List Workflows
- Post Put Data Catalog Encryption Settings
- Post Put Resource Policy
- Post Put Schema Version Metadata
- Post Put Workflow Run Properties
- Post Query Schema Version Metadata
- Post Register Schema Version
- Post Remove Schema Version Metadata
- Post Reset Job Bookmark
- Post Resume Workflow Run
- Post Run Statement
- Post Search Tables
- Post Start Blueprint Run
- Post Start Crawler
- Post Start Crawler Schedule
- Post Start Data Quality Rule Recommendation Run
- Post Start Data Quality Ruleset Evaluation Run
- Post Start Export Labels Task Run
- Post Start Import Labels Task Run
- Post Start Job Run
- Post Start ML Evaluation Task Run
- Post Start ML Labeling Set Generation Task Run
- Post Start Trigger
- Post Start Workflow Run
- Post Stop Crawler
- Post Stop Crawler Schedule
- Post Stop Session
- Post Stop Trigger
- Post Stop Workflow Run
- Post Tag Resource
- Post Untag Resource
- Post Update Blueprint
- Post Update Classifier
- Post Update Column Statistics For Partition
- Post Update Column Statistics For Table
- Post Update Connection
- Post Update Crawler
- Post Update Crawler Schedule
- Post Update Data Quality Ruleset
- Post Update Database
- Post Update Dev Endpoint
- Post Update Job
- Post Update Job From Source Control
- Post Update ML Transform
- Post Update Partition
- Post Update Registry
- Post Update Schema
- Post Update Source Control From Job
- Post Update Table
- Post Update Trigger
- Post Update User Defined Function
- Post Update Workflow

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from amazonaws-glue docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official amazonaws-glue OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **amazonaws-glue** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the amazonaws-glue API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
