import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Batch Create Partition",
					"value": "Batch Create Partition",
					"action": "Batch Create Partition",
					"description": "Creates one or more partitions in a batch operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.BatchCreatePartition"
						}
					}
				},
				{
					"name": "Batch Delete Connection",
					"value": "Batch Delete Connection",
					"action": "Batch Delete Connection",
					"description": "Deletes a list of connection definitions from the Data Catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.BatchDeleteConnection"
						}
					}
				},
				{
					"name": "Batch Delete Partition",
					"value": "Batch Delete Partition",
					"action": "Batch Delete Partition",
					"description": "Deletes one or more partitions in a batch operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.BatchDeletePartition"
						}
					}
				},
				{
					"name": "Batch Delete Table",
					"value": "Batch Delete Table",
					"action": "Batch Delete Table",
					"description": "<p>Deletes multiple tables at once.</p> <note> <p>After completing this operation, you no longer have access to the table versions and partitions that belong to the deleted table. Glue deletes these \"orphaned\" resources asynchronously in a timely manner, at the discretion of the service.</p> <p>To ensure the immediate deletion of all related resources, before calling <code>BatchDeleteTable</code>, use <code>DeleteTableVersion</code> or <code>BatchDeleteTableVersion</code>, and <code>DeletePartition</code> or <code>BatchDeletePartition</code>, to delete any resources that belong to the table.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.BatchDeleteTable"
						}
					}
				},
				{
					"name": "Batch Delete Table Version",
					"value": "Batch Delete Table Version",
					"action": "Batch Delete Table Version",
					"description": "Deletes a specified batch of versions of a table.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.BatchDeleteTableVersion"
						}
					}
				},
				{
					"name": "Batch Get Blueprints",
					"value": "Batch Get Blueprints",
					"action": "Batch Get Blueprints",
					"description": "Retrieves information about a list of blueprints.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.BatchGetBlueprints"
						}
					}
				},
				{
					"name": "Batch Get Crawlers",
					"value": "Batch Get Crawlers",
					"action": "Batch Get Crawlers",
					"description": "Returns a list of resource metadata for a given list of crawler names. After calling the <code>ListCrawlers</code> operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.BatchGetCrawlers"
						}
					}
				},
				{
					"name": "Batch Get Custom Entity Types",
					"value": "Batch Get Custom Entity Types",
					"action": "Batch Get Custom Entity Types",
					"description": "Retrieves the details for the custom patterns specified by a list of names.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes"
						}
					}
				},
				{
					"name": "Batch Get Data Quality Result",
					"value": "Batch Get Data Quality Result",
					"action": "Batch Get Data Quality Result",
					"description": "Retrieves a list of data quality results for the specified result IDs.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.BatchGetDataQualityResult"
						}
					}
				},
				{
					"name": "Batch Get Dev Endpoints",
					"value": "Batch Get Dev Endpoints",
					"action": "Batch Get Dev Endpoints",
					"description": "Returns a list of resource metadata for a given list of development endpoint names. After calling the <code>ListDevEndpoints</code> operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.BatchGetDevEndpoints"
						}
					}
				},
				{
					"name": "Batch Get Jobs",
					"value": "Batch Get Jobs",
					"action": "Batch Get Jobs",
					"description": "Returns a list of resource metadata for a given list of job names. After calling the <code>ListJobs</code> operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.BatchGetJobs"
						}
					}
				},
				{
					"name": "Batch Get Partition",
					"value": "Batch Get Partition",
					"action": "Batch Get Partition",
					"description": "Retrieves partitions in a batch request.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.BatchGetPartition"
						}
					}
				},
				{
					"name": "Batch Get Triggers",
					"value": "Batch Get Triggers",
					"action": "Batch Get Triggers",
					"description": "Returns a list of resource metadata for a given list of trigger names. After calling the <code>ListTriggers</code> operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.BatchGetTriggers"
						}
					}
				},
				{
					"name": "Batch Get Workflows",
					"value": "Batch Get Workflows",
					"action": "Batch Get Workflows",
					"description": "Returns a list of resource metadata for a given list of workflow names. After calling the <code>ListWorkflows</code> operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.BatchGetWorkflows"
						}
					}
				},
				{
					"name": "Batch Stop Job Run",
					"value": "Batch Stop Job Run",
					"action": "Batch Stop Job Run",
					"description": "Stops one or more job runs for a specified job definition.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.BatchStopJobRun"
						}
					}
				},
				{
					"name": "Batch Update Partition",
					"value": "Batch Update Partition",
					"action": "Batch Update Partition",
					"description": "Updates one or more partitions in a batch operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.BatchUpdatePartition"
						}
					}
				},
				{
					"name": "Cancel Data Quality Rule Recommendation Run",
					"value": "Cancel Data Quality Rule Recommendation Run",
					"action": "Cancel Data Quality Rule Recommendation Run",
					"description": "Cancels the specified recommendation run that was being used to generate rules.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun"
						}
					}
				},
				{
					"name": "Cancel Data Quality Ruleset Evaluation Run",
					"value": "Cancel Data Quality Ruleset Evaluation Run",
					"action": "Cancel Data Quality Ruleset Evaluation Run",
					"description": "Cancels a run where a ruleset is being evaluated against a data source.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun"
						}
					}
				},
				{
					"name": "Cancel ML Task Run",
					"value": "Cancel ML Task Run",
					"action": "Cancel ML Task Run",
					"description": "Cancels (stops) a task run. Machine learning task runs are asynchronous tasks that Glue runs on your behalf as part of various machine learning workflows. You can cancel a machine learning task run at any time by calling <code>CancelMLTaskRun</code> with a task run's parent transform's <code>TransformID</code> and the task run's <code>TaskRunId</code>. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CancelMLTaskRun"
						}
					}
				},
				{
					"name": "Cancel Statement",
					"value": "Cancel Statement",
					"action": "Cancel Statement",
					"description": "Cancels the statement.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CancelStatement"
						}
					}
				},
				{
					"name": "Check Schema Version Validity",
					"value": "Check Schema Version Validity",
					"action": "Check Schema Version Validity",
					"description": "Validates the supplied schema. This call has no side effects, it simply validates using the supplied schema using <code>DataFormat</code> as the format. Since it does not take a schema set name, no compatibility checks are performed.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity"
						}
					}
				},
				{
					"name": "Create Blueprint",
					"value": "Create Blueprint",
					"action": "Create Blueprint",
					"description": "Registers a blueprint with Glue.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CreateBlueprint"
						}
					}
				},
				{
					"name": "Create Classifier",
					"value": "Create Classifier",
					"action": "Create Classifier",
					"description": "Creates a classifier in the user's account. This can be a <code>GrokClassifier</code>, an <code>XMLClassifier</code>, a <code>JsonClassifier</code>, or a <code>CsvClassifier</code>, depending on which field of the request is present.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CreateClassifier"
						}
					}
				},
				{
					"name": "Create Connection",
					"value": "Create Connection",
					"action": "Create Connection",
					"description": "Creates a connection definition in the Data Catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CreateConnection"
						}
					}
				},
				{
					"name": "Create Crawler",
					"value": "Create Crawler",
					"action": "Create Crawler",
					"description": "Creates a new crawler with specified targets, role, configuration, and optional schedule. At least one crawl target must be specified, in the <code>s3Targets</code> field, the <code>jdbcTargets</code> field, or the <code>DynamoDBTargets</code> field.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CreateCrawler"
						}
					}
				},
				{
					"name": "Create Custom Entity Type",
					"value": "Create Custom Entity Type",
					"action": "Create Custom Entity Type",
					"description": "<p>Creates a custom pattern that is used to detect sensitive data across the columns and rows of your structured data.</p> <p>Each custom pattern you create specifies a regular expression and an optional list of context words. If no context words are passed only a regular expression is checked.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CreateCustomEntityType"
						}
					}
				},
				{
					"name": "Create Data Quality Ruleset",
					"value": "Create Data Quality Ruleset",
					"action": "Create Data Quality Ruleset",
					"description": "<p>Creates a data quality ruleset with DQDL rules applied to a specified Glue table.</p> <p>You create the ruleset using the Data Quality Definition Language (DQDL). For more information, see the Glue developer guide.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CreateDataQualityRuleset"
						}
					}
				},
				{
					"name": "Create Database",
					"value": "Create Database",
					"action": "Create Database",
					"description": "Creates a new database in a Data Catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CreateDatabase"
						}
					}
				},
				{
					"name": "Create Dev Endpoint",
					"value": "Create Dev Endpoint",
					"action": "Create Dev Endpoint",
					"description": "Creates a new development endpoint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CreateDevEndpoint"
						}
					}
				},
				{
					"name": "Create Job",
					"value": "Create Job",
					"action": "Create Job",
					"description": "Creates a new job definition.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CreateJob"
						}
					}
				},
				{
					"name": "Create ML Transform",
					"value": "Create ML Transform",
					"action": "Create ML Transform",
					"description": "<p>Creates an Glue machine learning transform. This operation creates the transform and all the necessary parameters to train it.</p> <p>Call this operation as the first step in the process of using a machine learning transform (such as the <code>FindMatches</code> transform) for deduplicating data. You can provide an optional <code>Description</code>, in addition to the parameters that you want to use for your algorithm.</p> <p>You must also specify certain parameters for the tasks that Glue runs on your behalf as part of learning from your data and creating a high-quality machine learning transform. These parameters include <code>Role</code>, and optionally, <code>AllocatedCapacity</code>, <code>Timeout</code>, and <code>MaxRetries</code>. For more information, see <a href=\"https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-jobs-job.html\">Jobs</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CreateMLTransform"
						}
					}
				},
				{
					"name": "Create Partition",
					"value": "Create Partition",
					"action": "Create Partition",
					"description": "Creates a new partition.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CreatePartition"
						}
					}
				},
				{
					"name": "Create Partition Index",
					"value": "Create Partition Index",
					"action": "Create Partition Index",
					"description": "Creates a specified partition index in an existing table.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CreatePartitionIndex"
						}
					}
				},
				{
					"name": "Create Registry",
					"value": "Create Registry",
					"action": "Create Registry",
					"description": "Creates a new registry which may be used to hold a collection of schemas.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CreateRegistry"
						}
					}
				},
				{
					"name": "Create Schema",
					"value": "Create Schema",
					"action": "Create Schema",
					"description": "<p>Creates a new schema set and registers the schema definition. Returns an error if the schema set already exists without actually registering the version.</p> <p>When the schema set is created, a version checkpoint will be set to the first version. Compatibility mode \"DISABLED\" restricts any additional schema versions from being added after the first schema version. For all other compatibility modes, validation of compatibility settings will be applied only from the second version onwards when the <code>RegisterSchemaVersion</code> API is used.</p> <p>When this API is called without a <code>RegistryId</code>, this will create an entry for a \"default-registry\" in the registry database tables, if it is not already present.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CreateSchema"
						}
					}
				},
				{
					"name": "Create Script",
					"value": "Create Script",
					"action": "Create Script",
					"description": "Transforms a directed acyclic graph (DAG) into code.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CreateScript"
						}
					}
				},
				{
					"name": "Create Security Configuration",
					"value": "Create Security Configuration",
					"action": "Create Security Configuration",
					"description": "Creates a new security configuration. A security configuration is a set of security properties that can be used by Glue. You can use a security configuration to encrypt data at rest. For information about using security configurations in Glue, see <a href=\"https://docs.aws.amazon.com/glue/latest/dg/encryption-security-configuration.html\">Encrypting Data Written by Crawlers, Jobs, and Development Endpoints</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CreateSecurityConfiguration"
						}
					}
				},
				{
					"name": "Create Session",
					"value": "Create Session",
					"action": "Create Session",
					"description": "Creates a new session.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CreateSession"
						}
					}
				},
				{
					"name": "Create Table",
					"value": "Create Table",
					"action": "Create Table",
					"description": "Creates a new table definition in the Data Catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CreateTable"
						}
					}
				},
				{
					"name": "Create Trigger",
					"value": "Create Trigger",
					"action": "Create Trigger",
					"description": "Creates a new trigger.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CreateTrigger"
						}
					}
				},
				{
					"name": "Create User Defined Function",
					"value": "Create User Defined Function",
					"action": "Create User Defined Function",
					"description": "Creates a new function definition in the Data Catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CreateUserDefinedFunction"
						}
					}
				},
				{
					"name": "Create Workflow",
					"value": "Create Workflow",
					"action": "Create Workflow",
					"description": "Creates a new workflow.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.CreateWorkflow"
						}
					}
				},
				{
					"name": "Delete Blueprint",
					"value": "Delete Blueprint",
					"action": "Delete Blueprint",
					"description": "Deletes an existing blueprint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteBlueprint"
						}
					}
				},
				{
					"name": "Delete Classifier",
					"value": "Delete Classifier",
					"action": "Delete Classifier",
					"description": "Removes a classifier from the Data Catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteClassifier"
						}
					}
				},
				{
					"name": "Delete Column Statistics For Partition",
					"value": "Delete Column Statistics For Partition",
					"action": "Delete Column Statistics For Partition",
					"description": "<p>Delete the partition column statistics of a column.</p> <p>The Identity and Access Management (IAM) permission required for this operation is <code>DeletePartition</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition"
						}
					}
				},
				{
					"name": "Delete Column Statistics For Table",
					"value": "Delete Column Statistics For Table",
					"action": "Delete Column Statistics For Table",
					"description": "<p>Retrieves table statistics of columns.</p> <p>The Identity and Access Management (IAM) permission required for this operation is <code>DeleteTable</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable"
						}
					}
				},
				{
					"name": "Delete Connection",
					"value": "Delete Connection",
					"action": "Delete Connection",
					"description": "Deletes a connection from the Data Catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteConnection"
						}
					}
				},
				{
					"name": "Delete Crawler",
					"value": "Delete Crawler",
					"action": "Delete Crawler",
					"description": "Removes a specified crawler from the Glue Data Catalog, unless the crawler state is <code>RUNNING</code>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteCrawler"
						}
					}
				},
				{
					"name": "Delete Custom Entity Type",
					"value": "Delete Custom Entity Type",
					"action": "Delete Custom Entity Type",
					"description": "Deletes a custom pattern by specifying its name.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteCustomEntityType"
						}
					}
				},
				{
					"name": "Delete Data Quality Ruleset",
					"value": "Delete Data Quality Ruleset",
					"action": "Delete Data Quality Ruleset",
					"description": "Deletes a data quality ruleset.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset"
						}
					}
				},
				{
					"name": "Delete Database",
					"value": "Delete Database",
					"action": "Delete Database",
					"description": "<p>Removes a specified database from a Data Catalog.</p> <note> <p>After completing this operation, you no longer have access to the tables (and all table versions and partitions that might belong to the tables) and the user-defined functions in the deleted database. Glue deletes these \"orphaned\" resources asynchronously in a timely manner, at the discretion of the service.</p> <p>To ensure the immediate deletion of all related resources, before calling <code>DeleteDatabase</code>, use <code>DeleteTableVersion</code> or <code>BatchDeleteTableVersion</code>, <code>DeletePartition</code> or <code>BatchDeletePartition</code>, <code>DeleteUserDefinedFunction</code>, and <code>DeleteTable</code> or <code>BatchDeleteTable</code>, to delete any resources that belong to the database.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteDatabase"
						}
					}
				},
				{
					"name": "Delete Dev Endpoint",
					"value": "Delete Dev Endpoint",
					"action": "Delete Dev Endpoint",
					"description": "Deletes a specified development endpoint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteDevEndpoint"
						}
					}
				},
				{
					"name": "Delete Job",
					"value": "Delete Job",
					"action": "Delete Job",
					"description": "Deletes a specified job definition. If the job definition is not found, no exception is thrown.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteJob"
						}
					}
				},
				{
					"name": "Delete ML Transform",
					"value": "Delete ML Transform",
					"action": "Delete ML Transform",
					"description": "Deletes an Glue machine learning transform. Machine learning transforms are a special type of transform that use machine learning to learn the details of the transformation to be performed by learning from examples provided by humans. These transformations are then saved by Glue. If you no longer need a transform, you can delete it by calling <code>DeleteMLTransforms</code>. However, any Glue jobs that still reference the deleted transform will no longer succeed.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteMLTransform"
						}
					}
				},
				{
					"name": "Delete Partition",
					"value": "Delete Partition",
					"action": "Delete Partition",
					"description": "Deletes a specified partition.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeletePartition"
						}
					}
				},
				{
					"name": "Delete Partition Index",
					"value": "Delete Partition Index",
					"action": "Delete Partition Index",
					"description": "Deletes a specified partition index from an existing table.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeletePartitionIndex"
						}
					}
				},
				{
					"name": "Delete Registry",
					"value": "Delete Registry",
					"action": "Delete Registry",
					"description": "Delete the entire registry including schema and all of its versions. To get the status of the delete operation, you can call the <code>GetRegistry</code> API after the asynchronous call. Deleting a registry will deactivate all online operations for the registry such as the <code>UpdateRegistry</code>, <code>CreateSchema</code>, <code>UpdateSchema</code>, and <code>RegisterSchemaVersion</code> APIs. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteRegistry"
						}
					}
				},
				{
					"name": "Delete Resource Policy",
					"value": "Delete Resource Policy",
					"action": "Delete Resource Policy",
					"description": "Deletes a specified policy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteResourcePolicy"
						}
					}
				},
				{
					"name": "Delete Schema",
					"value": "Delete Schema",
					"action": "Delete Schema",
					"description": "Deletes the entire schema set, including the schema set and all of its versions. To get the status of the delete operation, you can call <code>GetSchema</code> API after the asynchronous call. Deleting a registry will deactivate all online operations for the schema, such as the <code>GetSchemaByDefinition</code>, and <code>RegisterSchemaVersion</code> APIs.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteSchema"
						}
					}
				},
				{
					"name": "Delete Schema Versions",
					"value": "Delete Schema Versions",
					"action": "Delete Schema Versions",
					"description": "<p>Remove versions from the specified schema. A version number or range may be supplied. If the compatibility mode forbids deleting of a version that is necessary, such as BACKWARDS_FULL, an error is returned. Calling the <code>GetSchemaVersions</code> API after this call will list the status of the deleted versions.</p> <p>When the range of version numbers contain check pointed version, the API will return a 409 conflict and will not proceed with the deletion. You have to remove the checkpoint first using the <code>DeleteSchemaCheckpoint</code> API before using this API.</p> <p>You cannot use the <code>DeleteSchemaVersions</code> API to delete the first schema version in the schema set. The first schema version can only be deleted by the <code>DeleteSchema</code> API. This operation will also delete the attached <code>SchemaVersionMetadata</code> under the schema versions. Hard deletes will be enforced on the database.</p> <p>If the compatibility mode forbids deleting of a version that is necessary, such as BACKWARDS_FULL, an error is returned.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteSchemaVersions"
						}
					}
				},
				{
					"name": "Delete Security Configuration",
					"value": "Delete Security Configuration",
					"action": "Delete Security Configuration",
					"description": "Deletes a specified security configuration.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration"
						}
					}
				},
				{
					"name": "Delete Session",
					"value": "Delete Session",
					"action": "Delete Session",
					"description": "Deletes the session.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteSession"
						}
					}
				},
				{
					"name": "Delete Table",
					"value": "Delete Table",
					"action": "Delete Table",
					"description": "<p>Removes a table definition from the Data Catalog.</p> <note> <p>After completing this operation, you no longer have access to the table versions and partitions that belong to the deleted table. Glue deletes these \"orphaned\" resources asynchronously in a timely manner, at the discretion of the service.</p> <p>To ensure the immediate deletion of all related resources, before calling <code>DeleteTable</code>, use <code>DeleteTableVersion</code> or <code>BatchDeleteTableVersion</code>, and <code>DeletePartition</code> or <code>BatchDeletePartition</code>, to delete any resources that belong to the table.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteTable"
						}
					}
				},
				{
					"name": "Delete Table Version",
					"value": "Delete Table Version",
					"action": "Delete Table Version",
					"description": "Deletes a specified version of a table.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteTableVersion"
						}
					}
				},
				{
					"name": "Delete Trigger",
					"value": "Delete Trigger",
					"action": "Delete Trigger",
					"description": "Deletes a specified trigger. If the trigger is not found, no exception is thrown.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteTrigger"
						}
					}
				},
				{
					"name": "Delete User Defined Function",
					"value": "Delete User Defined Function",
					"action": "Delete User Defined Function",
					"description": "Deletes an existing function definition from the Data Catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction"
						}
					}
				},
				{
					"name": "Delete Workflow",
					"value": "Delete Workflow",
					"action": "Delete Workflow",
					"description": "Deletes a workflow.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.DeleteWorkflow"
						}
					}
				},
				{
					"name": "Get Blueprint",
					"value": "Get Blueprint",
					"action": "Get Blueprint",
					"description": "Retrieves the details of a blueprint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetBlueprint"
						}
					}
				},
				{
					"name": "Get Blueprint Run",
					"value": "Get Blueprint Run",
					"action": "Get Blueprint Run",
					"description": "Retrieves the details of a blueprint run.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetBlueprintRun"
						}
					}
				},
				{
					"name": "Get Blueprint Runs",
					"value": "Get Blueprint Runs",
					"action": "Get Blueprint Runs",
					"description": "Retrieves the details of blueprint runs for a specified blueprint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetBlueprintRuns"
						}
					}
				},
				{
					"name": "Get Catalog Import Status",
					"value": "Get Catalog Import Status",
					"action": "Get Catalog Import Status",
					"description": "Retrieves the status of a migration operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetCatalogImportStatus"
						}
					}
				},
				{
					"name": "Get Classifier",
					"value": "Get Classifier",
					"action": "Get Classifier",
					"description": "Retrieve a classifier by name.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetClassifier"
						}
					}
				},
				{
					"name": "Get Classifiers",
					"value": "Get Classifiers",
					"action": "Get Classifiers",
					"description": "Lists all classifier objects in the Data Catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetClassifiers"
						}
					}
				},
				{
					"name": "Get Column Statistics For Partition",
					"value": "Get Column Statistics For Partition",
					"action": "Get Column Statistics For Partition",
					"description": "<p>Retrieves partition statistics of columns.</p> <p>The Identity and Access Management (IAM) permission required for this operation is <code>GetPartition</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition"
						}
					}
				},
				{
					"name": "Get Column Statistics For Table",
					"value": "Get Column Statistics For Table",
					"action": "Get Column Statistics For Table",
					"description": "<p>Retrieves table statistics of columns.</p> <p>The Identity and Access Management (IAM) permission required for this operation is <code>GetTable</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable"
						}
					}
				},
				{
					"name": "Get Connection",
					"value": "Get Connection",
					"action": "Get Connection",
					"description": "Retrieves a connection definition from the Data Catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetConnection"
						}
					}
				},
				{
					"name": "Get Connections",
					"value": "Get Connections",
					"action": "Get Connections",
					"description": "Retrieves a list of connection definitions from the Data Catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetConnections"
						}
					}
				},
				{
					"name": "Get Crawler",
					"value": "Get Crawler",
					"action": "Get Crawler",
					"description": "Retrieves metadata for a specified crawler.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetCrawler"
						}
					}
				},
				{
					"name": "Get Crawler Metrics",
					"value": "Get Crawler Metrics",
					"action": "Get Crawler Metrics",
					"description": "Retrieves metrics about specified crawlers.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetCrawlerMetrics"
						}
					}
				},
				{
					"name": "Get Crawlers",
					"value": "Get Crawlers",
					"action": "Get Crawlers",
					"description": "Retrieves metadata for all crawlers defined in the customer account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetCrawlers"
						}
					}
				},
				{
					"name": "Get Custom Entity Type",
					"value": "Get Custom Entity Type",
					"action": "Get Custom Entity Type",
					"description": "Retrieves the details of a custom pattern by specifying its name.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetCustomEntityType"
						}
					}
				},
				{
					"name": "Get Data Catalog Encryption Settings",
					"value": "Get Data Catalog Encryption Settings",
					"action": "Get Data Catalog Encryption Settings",
					"description": "Retrieves the security configuration for a specified catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings"
						}
					}
				},
				{
					"name": "Get Data Quality Result",
					"value": "Get Data Quality Result",
					"action": "Get Data Quality Result",
					"description": "Retrieves the result of a data quality rule evaluation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetDataQualityResult"
						}
					}
				},
				{
					"name": "Get Data Quality Rule Recommendation Run",
					"value": "Get Data Quality Rule Recommendation Run",
					"action": "Get Data Quality Rule Recommendation Run",
					"description": "Gets the specified recommendation run that was used to generate rules.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun"
						}
					}
				},
				{
					"name": "Get Data Quality Ruleset",
					"value": "Get Data Quality Ruleset",
					"action": "Get Data Quality Ruleset",
					"description": "Returns an existing ruleset by identifier or name.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetDataQualityRuleset"
						}
					}
				},
				{
					"name": "Get Data Quality Ruleset Evaluation Run",
					"value": "Get Data Quality Ruleset Evaluation Run",
					"action": "Get Data Quality Ruleset Evaluation Run",
					"description": "Retrieves a specific run where a ruleset is evaluated against a data source.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun"
						}
					}
				},
				{
					"name": "Get Database",
					"value": "Get Database",
					"action": "Get Database",
					"description": "Retrieves the definition of a specified database.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetDatabase"
						}
					}
				},
				{
					"name": "Get Databases",
					"value": "Get Databases",
					"action": "Get Databases",
					"description": "Retrieves all databases defined in a given Data Catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetDatabases"
						}
					}
				},
				{
					"name": "Get Dataflow Graph",
					"value": "Get Dataflow Graph",
					"action": "Get Dataflow Graph",
					"description": "Transforms a Python script into a directed acyclic graph (DAG). ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetDataflowGraph"
						}
					}
				},
				{
					"name": "Get Dev Endpoint",
					"value": "Get Dev Endpoint",
					"action": "Get Dev Endpoint",
					"description": "<p>Retrieves information about a specified development endpoint.</p> <note> <p>When you create a development endpoint in a virtual private cloud (VPC), Glue returns only a private IP address, and the public IP address field is not populated. When you create a non-VPC development endpoint, Glue returns only a public IP address.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetDevEndpoint"
						}
					}
				},
				{
					"name": "Get Dev Endpoints",
					"value": "Get Dev Endpoints",
					"action": "Get Dev Endpoints",
					"description": "<p>Retrieves all the development endpoints in this Amazon Web Services account.</p> <note> <p>When you create a development endpoint in a virtual private cloud (VPC), Glue returns only a private IP address and the public IP address field is not populated. When you create a non-VPC development endpoint, Glue returns only a public IP address.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetDevEndpoints"
						}
					}
				},
				{
					"name": "Get Job",
					"value": "Get Job",
					"action": "Get Job",
					"description": "Retrieves an existing job definition.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetJob"
						}
					}
				},
				{
					"name": "Get Job Bookmark",
					"value": "Get Job Bookmark",
					"action": "Get Job Bookmark",
					"description": "<p>Returns information on a job bookmark entry.</p> <p>For more information about enabling and using job bookmarks, see:</p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html\">Tracking processed data using job bookmarks</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html\">Job parameters used by Glue</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-jobs-job.html#aws-glue-api-jobs-job-Job\">Job structure</a> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetJobBookmark"
						}
					}
				},
				{
					"name": "Get Job Run",
					"value": "Get Job Run",
					"action": "Get Job Run",
					"description": "Retrieves the metadata for a given job run.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetJobRun"
						}
					}
				},
				{
					"name": "Get Job Runs",
					"value": "Get Job Runs",
					"action": "Get Job Runs",
					"description": "Retrieves metadata for all runs of a given job definition.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetJobRuns"
						}
					}
				},
				{
					"name": "Get Jobs",
					"value": "Get Jobs",
					"action": "Get Jobs",
					"description": "Retrieves all current job definitions.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetJobs"
						}
					}
				},
				{
					"name": "Get ML Task Run",
					"value": "Get ML Task Run",
					"action": "Get ML Task Run",
					"description": "Gets details for a specific task run on a machine learning transform. Machine learning task runs are asynchronous tasks that Glue runs on your behalf as part of various machine learning workflows. You can check the stats of any task run by calling <code>GetMLTaskRun</code> with the <code>TaskRunID</code> and its parent transform's <code>TransformID</code>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetMLTaskRun"
						}
					}
				},
				{
					"name": "Get ML Task Runs",
					"value": "Get ML Task Runs",
					"action": "Get ML Task Runs",
					"description": "<p>Gets a list of runs for a machine learning transform. Machine learning task runs are asynchronous tasks that Glue runs on your behalf as part of various machine learning workflows. You can get a sortable, filterable list of machine learning task runs by calling <code>GetMLTaskRuns</code> with their parent transform's <code>TransformID</code> and other optional parameters as documented in this section.</p> <p>This operation returns a list of historic runs and must be paginated.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetMLTaskRuns"
						}
					}
				},
				{
					"name": "Get ML Transform",
					"value": "Get ML Transform",
					"action": "Get ML Transform",
					"description": "Gets an Glue machine learning transform artifact and all its corresponding metadata. Machine learning transforms are a special type of transform that use machine learning to learn the details of the transformation to be performed by learning from examples provided by humans. These transformations are then saved by Glue. You can retrieve their metadata by calling <code>GetMLTransform</code>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetMLTransform"
						}
					}
				},
				{
					"name": "Get ML Transforms",
					"value": "Get ML Transforms",
					"action": "Get ML Transforms",
					"description": "Gets a sortable, filterable list of existing Glue machine learning transforms. Machine learning transforms are a special type of transform that use machine learning to learn the details of the transformation to be performed by learning from examples provided by humans. These transformations are then saved by Glue, and you can retrieve their metadata by calling <code>GetMLTransforms</code>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetMLTransforms"
						}
					}
				},
				{
					"name": "Get Mapping",
					"value": "Get Mapping",
					"action": "Get Mapping",
					"description": "Creates mappings.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetMapping"
						}
					}
				},
				{
					"name": "Get Partition",
					"value": "Get Partition",
					"action": "Get Partition",
					"description": "Retrieves information about a specified partition.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetPartition"
						}
					}
				},
				{
					"name": "Get Partition Indexes",
					"value": "Get Partition Indexes",
					"action": "Get Partition Indexes",
					"description": "Retrieves the partition indexes associated with a table.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetPartitionIndexes"
						}
					}
				},
				{
					"name": "Get Partitions",
					"value": "Get Partitions",
					"action": "Get Partitions",
					"description": "Retrieves information about the partitions in a table.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetPartitions"
						}
					}
				},
				{
					"name": "Get Plan",
					"value": "Get Plan",
					"action": "Get Plan",
					"description": "Gets code to perform a specified mapping.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetPlan"
						}
					}
				},
				{
					"name": "Get Registry",
					"value": "Get Registry",
					"action": "Get Registry",
					"description": "Describes the specified registry in detail.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetRegistry"
						}
					}
				},
				{
					"name": "Get Resource Policies",
					"value": "Get Resource Policies",
					"action": "Get Resource Policies",
					"description": "<p>Retrieves the resource policies set on individual resources by Resource Access Manager during cross-account permission grants. Also retrieves the Data Catalog resource policy.</p> <p>If you enabled metadata encryption in Data Catalog settings, and you do not have permission on the KMS key, the operation can't return the Data Catalog resource policy.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetResourcePolicies"
						}
					}
				},
				{
					"name": "Get Resource Policy",
					"value": "Get Resource Policy",
					"action": "Get Resource Policy",
					"description": "Retrieves a specified resource policy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetResourcePolicy"
						}
					}
				},
				{
					"name": "Get Schema",
					"value": "Get Schema",
					"action": "Get Schema",
					"description": "Describes the specified schema in detail.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetSchema"
						}
					}
				},
				{
					"name": "Get Schema By Definition",
					"value": "Get Schema By Definition",
					"action": "Get Schema By Definition",
					"description": "Retrieves a schema by the <code>SchemaDefinition</code>. The schema definition is sent to the Schema Registry, canonicalized, and hashed. If the hash is matched within the scope of the <code>SchemaName</code> or ARN (or the default registry, if none is supplied), that schema’s metadata is returned. Otherwise, a 404 or NotFound error is returned. Schema versions in <code>Deleted</code> statuses will not be included in the results.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetSchemaByDefinition"
						}
					}
				},
				{
					"name": "Get Schema Version",
					"value": "Get Schema Version",
					"action": "Get Schema Version",
					"description": "Get the specified schema by its unique ID assigned when a version of the schema is created or registered. Schema versions in Deleted status will not be included in the results.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetSchemaVersion"
						}
					}
				},
				{
					"name": "Get Schema Versions Diff",
					"value": "Get Schema Versions Diff",
					"action": "Get Schema Versions Diff",
					"description": "<p>Fetches the schema version difference in the specified difference type between two stored schema versions in the Schema Registry.</p> <p>This API allows you to compare two schema versions between two schema definitions under the same schema.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff"
						}
					}
				},
				{
					"name": "Get Security Configuration",
					"value": "Get Security Configuration",
					"action": "Get Security Configuration",
					"description": "Retrieves a specified security configuration.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetSecurityConfiguration"
						}
					}
				},
				{
					"name": "Get Security Configurations",
					"value": "Get Security Configurations",
					"action": "Get Security Configurations",
					"description": "Retrieves a list of all security configurations.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetSecurityConfigurations"
						}
					}
				},
				{
					"name": "Get Session",
					"value": "Get Session",
					"action": "Get Session",
					"description": "Retrieves the session.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetSession"
						}
					}
				},
				{
					"name": "Get Statement",
					"value": "Get Statement",
					"action": "Get Statement",
					"description": "Retrieves the statement.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetStatement"
						}
					}
				},
				{
					"name": "Get Table",
					"value": "Get Table",
					"action": "Get Table",
					"description": "Retrieves the <code>Table</code> definition in a Data Catalog for a specified table.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetTable"
						}
					}
				},
				{
					"name": "Get Table Version",
					"value": "Get Table Version",
					"action": "Get Table Version",
					"description": "Retrieves a specified version of a table.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetTableVersion"
						}
					}
				},
				{
					"name": "Get Table Versions",
					"value": "Get Table Versions",
					"action": "Get Table Versions",
					"description": "Retrieves a list of strings that identify available versions of a specified table.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetTableVersions"
						}
					}
				},
				{
					"name": "Get Tables",
					"value": "Get Tables",
					"action": "Get Tables",
					"description": "Retrieves the definitions of some or all of the tables in a given <code>Database</code>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetTables"
						}
					}
				},
				{
					"name": "Get Tags",
					"value": "Get Tags",
					"action": "Get Tags",
					"description": "Retrieves a list of tags associated with a resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetTags"
						}
					}
				},
				{
					"name": "Get Trigger",
					"value": "Get Trigger",
					"action": "Get Trigger",
					"description": "Retrieves the definition of a trigger.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetTrigger"
						}
					}
				},
				{
					"name": "Get Triggers",
					"value": "Get Triggers",
					"action": "Get Triggers",
					"description": "Gets all the triggers associated with a job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetTriggers"
						}
					}
				},
				{
					"name": "Get Unfiltered Partition Metadata",
					"value": "Get Unfiltered Partition Metadata",
					"action": "Get Unfiltered Partition Metadata",
					"description": "<p>Retrieves partition metadata from the Data Catalog that contains unfiltered metadata.</p> <p>For IAM authorization, the public IAM action associated with this API is <code>glue:GetPartition</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata"
						}
					}
				},
				{
					"name": "Get Unfiltered Partitions Metadata",
					"value": "Get Unfiltered Partitions Metadata",
					"action": "Get Unfiltered Partitions Metadata",
					"description": "<p>Retrieves partition metadata from the Data Catalog that contains unfiltered metadata.</p> <p>For IAM authorization, the public IAM action associated with this API is <code>glue:GetPartitions</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata"
						}
					}
				},
				{
					"name": "Get Unfiltered Table Metadata",
					"value": "Get Unfiltered Table Metadata",
					"action": "Get Unfiltered Table Metadata",
					"description": "<p>Retrieves table metadata from the Data Catalog that contains unfiltered metadata.</p> <p>For IAM authorization, the public IAM action associated with this API is <code>glue:GetTable</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata"
						}
					}
				},
				{
					"name": "Get User Defined Function",
					"value": "Get User Defined Function",
					"action": "Get User Defined Function",
					"description": "Retrieves a specified function definition from the Data Catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetUserDefinedFunction"
						}
					}
				},
				{
					"name": "Get User Defined Functions",
					"value": "Get User Defined Functions",
					"action": "Get User Defined Functions",
					"description": "Retrieves multiple function definitions from the Data Catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetUserDefinedFunctions"
						}
					}
				},
				{
					"name": "Get Workflow",
					"value": "Get Workflow",
					"action": "Get Workflow",
					"description": "Retrieves resource metadata for a workflow.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetWorkflow"
						}
					}
				},
				{
					"name": "Get Workflow Run",
					"value": "Get Workflow Run",
					"action": "Get Workflow Run",
					"description": "Retrieves the metadata for a given workflow run. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetWorkflowRun"
						}
					}
				},
				{
					"name": "Get Workflow Run Properties",
					"value": "Get Workflow Run Properties",
					"action": "Get Workflow Run Properties",
					"description": "Retrieves the workflow run properties which were set during the run.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetWorkflowRunProperties"
						}
					}
				},
				{
					"name": "Get Workflow Runs",
					"value": "Get Workflow Runs",
					"action": "Get Workflow Runs",
					"description": "Retrieves metadata for all runs of a given workflow.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.GetWorkflowRuns"
						}
					}
				},
				{
					"name": "Import Catalog To Glue",
					"value": "Import Catalog To Glue",
					"action": "Import Catalog To Glue",
					"description": "Imports an existing Amazon Athena Data Catalog to Glue.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.ImportCatalogToGlue"
						}
					}
				},
				{
					"name": "List Blueprints",
					"value": "List Blueprints",
					"action": "List Blueprints",
					"description": "Lists all the blueprint names in an account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.ListBlueprints"
						}
					}
				},
				{
					"name": "List Crawlers",
					"value": "List Crawlers",
					"action": "List Crawlers",
					"description": "<p>Retrieves the names of all crawler resources in this Amazon Web Services account, or the resources with the specified tag. This operation allows you to see which resources are available in your account, and their names.</p> <p>This operation takes the optional <code>Tags</code> field, which you can use as a filter on the response so that tagged resources can be retrieved as a group. If you choose to use tags filtering, only resources with the tag are retrieved.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.ListCrawlers"
						}
					}
				},
				{
					"name": "List Crawls",
					"value": "List Crawls",
					"action": "List Crawls",
					"description": "<p>Returns all the crawls of a specified crawler. Returns only the crawls that have occurred since the launch date of the crawler history feature, and only retains up to 12 months of crawls. Older crawls will not be returned.</p> <p>You may use this API to:</p> <ul> <li> <p>Retrive all the crawls of a specified crawler.</p> </li> <li> <p>Retrieve all the crawls of a specified crawler within a limited count.</p> </li> <li> <p>Retrieve all the crawls of a specified crawler in a specific time range.</p> </li> <li> <p>Retrieve all the crawls of a specified crawler with a particular state, crawl ID, or DPU hour value.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.ListCrawls"
						}
					}
				},
				{
					"name": "List Custom Entity Types",
					"value": "List Custom Entity Types",
					"action": "List Custom Entity Types",
					"description": "Lists all the custom patterns that have been created.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.ListCustomEntityTypes"
						}
					}
				},
				{
					"name": "List Data Quality Results",
					"value": "List Data Quality Results",
					"action": "List Data Quality Results",
					"description": "Returns all data quality execution results for your account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.ListDataQualityResults"
						}
					}
				},
				{
					"name": "List Data Quality Rule Recommendation Runs",
					"value": "List Data Quality Rule Recommendation Runs",
					"action": "List Data Quality Rule Recommendation Runs",
					"description": "Lists the recommendation runs meeting the filter criteria.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns"
						}
					}
				},
				{
					"name": "List Data Quality Ruleset Evaluation Runs",
					"value": "List Data Quality Ruleset Evaluation Runs",
					"action": "List Data Quality Ruleset Evaluation Runs",
					"description": "Lists all the runs meeting the filter criteria, where a ruleset is evaluated against a data source.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns"
						}
					}
				},
				{
					"name": "List Data Quality Rulesets",
					"value": "List Data Quality Rulesets",
					"action": "List Data Quality Rulesets",
					"description": "Returns a paginated list of rulesets for the specified list of Glue tables.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.ListDataQualityRulesets"
						}
					}
				},
				{
					"name": "List Dev Endpoints",
					"value": "List Dev Endpoints",
					"action": "List Dev Endpoints",
					"description": "<p>Retrieves the names of all <code>DevEndpoint</code> resources in this Amazon Web Services account, or the resources with the specified tag. This operation allows you to see which resources are available in your account, and their names.</p> <p>This operation takes the optional <code>Tags</code> field, which you can use as a filter on the response so that tagged resources can be retrieved as a group. If you choose to use tags filtering, only resources with the tag are retrieved.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.ListDevEndpoints"
						}
					}
				},
				{
					"name": "List Jobs",
					"value": "List Jobs",
					"action": "List Jobs",
					"description": "<p>Retrieves the names of all job resources in this Amazon Web Services account, or the resources with the specified tag. This operation allows you to see which resources are available in your account, and their names.</p> <p>This operation takes the optional <code>Tags</code> field, which you can use as a filter on the response so that tagged resources can be retrieved as a group. If you choose to use tags filtering, only resources with the tag are retrieved.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.ListJobs"
						}
					}
				},
				{
					"name": "List ML Transforms",
					"value": "List ML Transforms",
					"action": "List ML Transforms",
					"description": " Retrieves a sortable, filterable list of existing Glue machine learning transforms in this Amazon Web Services account, or the resources with the specified tag. This operation takes the optional <code>Tags</code> field, which you can use as a filter of the responses so that tagged resources can be retrieved as a group. If you choose to use tag filtering, only resources with the tags are retrieved. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.ListMLTransforms"
						}
					}
				},
				{
					"name": "List Registries",
					"value": "List Registries",
					"action": "List Registries",
					"description": "Returns a list of registries that you have created, with minimal registry information. Registries in the <code>Deleting</code> status will not be included in the results. Empty results will be returned if there are no registries available.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.ListRegistries"
						}
					}
				},
				{
					"name": "List Schema Versions",
					"value": "List Schema Versions",
					"action": "List Schema Versions",
					"description": "Returns a list of schema versions that you have created, with minimal information. Schema versions in Deleted status will not be included in the results. Empty results will be returned if there are no schema versions available.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.ListSchemaVersions"
						}
					}
				},
				{
					"name": "List Schemas",
					"value": "List Schemas",
					"action": "List Schemas",
					"description": "<p>Returns a list of schemas with minimal details. Schemas in Deleting status will not be included in the results. Empty results will be returned if there are no schemas available.</p> <p>When the <code>RegistryId</code> is not provided, all the schemas across registries will be part of the API response.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.ListSchemas"
						}
					}
				},
				{
					"name": "List Sessions",
					"value": "List Sessions",
					"action": "List Sessions",
					"description": "Retrieve a list of sessions.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.ListSessions"
						}
					}
				},
				{
					"name": "List Statements",
					"value": "List Statements",
					"action": "List Statements",
					"description": "Lists statements for the session.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.ListStatements"
						}
					}
				},
				{
					"name": "List Triggers",
					"value": "List Triggers",
					"action": "List Triggers",
					"description": "<p>Retrieves the names of all trigger resources in this Amazon Web Services account, or the resources with the specified tag. This operation allows you to see which resources are available in your account, and their names.</p> <p>This operation takes the optional <code>Tags</code> field, which you can use as a filter on the response so that tagged resources can be retrieved as a group. If you choose to use tags filtering, only resources with the tag are retrieved.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.ListTriggers"
						}
					}
				},
				{
					"name": "List Workflows",
					"value": "List Workflows",
					"action": "List Workflows",
					"description": "Lists names of workflows created in the account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.ListWorkflows"
						}
					}
				},
				{
					"name": "Put Data Catalog Encryption Settings",
					"value": "Put Data Catalog Encryption Settings",
					"action": "Put Data Catalog Encryption Settings",
					"description": "Sets the security configuration for a specified catalog. After the configuration has been set, the specified encryption is applied to every catalog write thereafter.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings"
						}
					}
				},
				{
					"name": "Put Resource Policy",
					"value": "Put Resource Policy",
					"action": "Put Resource Policy",
					"description": "Sets the Data Catalog resource policy for access control.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.PutResourcePolicy"
						}
					}
				},
				{
					"name": "Put Schema Version Metadata",
					"value": "Put Schema Version Metadata",
					"action": "Put Schema Version Metadata",
					"description": "Puts the metadata key value pair for a specified schema version ID. A maximum of 10 key value pairs will be allowed per schema version. They can be added over one or more calls.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata"
						}
					}
				},
				{
					"name": "Put Workflow Run Properties",
					"value": "Put Workflow Run Properties",
					"action": "Put Workflow Run Properties",
					"description": "Puts the specified workflow run properties for the given workflow run. If a property already exists for the specified run, then it overrides the value otherwise adds the property to existing properties.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.PutWorkflowRunProperties"
						}
					}
				},
				{
					"name": "Query Schema Version Metadata",
					"value": "Query Schema Version Metadata",
					"action": "Query Schema Version Metadata",
					"description": "Queries for the schema version metadata information. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata"
						}
					}
				},
				{
					"name": "Register Schema Version",
					"value": "Register Schema Version",
					"action": "Register Schema Version",
					"description": "<p>Adds a new version to the existing schema. Returns an error if new version of schema does not meet the compatibility requirements of the schema set. This API will not create a new schema set and will return a 404 error if the schema set is not already present in the Schema Registry.</p> <p>If this is the first schema definition to be registered in the Schema Registry, this API will store the schema version and return immediately. Otherwise, this call has the potential to run longer than other operations due to compatibility modes. You can call the <code>GetSchemaVersion</code> API with the <code>SchemaVersionId</code> to check compatibility modes.</p> <p>If the same schema definition is already stored in Schema Registry as a version, the schema ID of the existing schema is returned to the caller.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.RegisterSchemaVersion"
						}
					}
				},
				{
					"name": "Remove Schema Version Metadata",
					"value": "Remove Schema Version Metadata",
					"action": "Remove Schema Version Metadata",
					"description": "Removes a key value pair from the schema version metadata for the specified schema version ID.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata"
						}
					}
				},
				{
					"name": "Reset Job Bookmark",
					"value": "Reset Job Bookmark",
					"action": "Reset Job Bookmark",
					"description": "<p>Resets a bookmark entry.</p> <p>For more information about enabling and using job bookmarks, see:</p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html\">Tracking processed data using job bookmarks</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html\">Job parameters used by Glue</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-jobs-job.html#aws-glue-api-jobs-job-Job\">Job structure</a> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.ResetJobBookmark"
						}
					}
				},
				{
					"name": "Resume Workflow Run",
					"value": "Resume Workflow Run",
					"action": "Resume Workflow Run",
					"description": "Restarts selected nodes of a previous partially completed workflow run and resumes the workflow run. The selected nodes and all nodes that are downstream from the selected nodes are run.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.ResumeWorkflowRun"
						}
					}
				},
				{
					"name": "Run Statement",
					"value": "Run Statement",
					"action": "Run Statement",
					"description": "Executes the statement.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.RunStatement"
						}
					}
				},
				{
					"name": "Search Tables",
					"value": "Search Tables",
					"action": "Search Tables",
					"description": "<p>Searches a set of tables based on properties in the table metadata as well as on the parent database. You can search against text or filter conditions. </p> <p>You can only get tables that you have access to based on the security policies defined in Lake Formation. You need at least a read-only access to the table for it to be returned. If you do not have access to all the columns in the table, these columns will not be searched against when returning the list of tables back to you. If you have access to the columns but not the data in the columns, those columns and the associated metadata for those columns will be included in the search. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.SearchTables"
						}
					}
				},
				{
					"name": "Start Blueprint Run",
					"value": "Start Blueprint Run",
					"action": "Start Blueprint Run",
					"description": "Starts a new run of the specified blueprint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.StartBlueprintRun"
						}
					}
				},
				{
					"name": "Start Crawler",
					"value": "Start Crawler",
					"action": "Start Crawler",
					"description": "Starts a crawl using the specified crawler, regardless of what is scheduled. If the crawler is already running, returns a <a href=\"https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-exceptions.html#aws-glue-api-exceptions-CrawlerRunningException\">CrawlerRunningException</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.StartCrawler"
						}
					}
				},
				{
					"name": "Start Crawler Schedule",
					"value": "Start Crawler Schedule",
					"action": "Start Crawler Schedule",
					"description": "Changes the schedule state of the specified crawler to <code>SCHEDULED</code>, unless the crawler is already running or the schedule state is already <code>SCHEDULED</code>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.StartCrawlerSchedule"
						}
					}
				},
				{
					"name": "Start Data Quality Rule Recommendation Run",
					"value": "Start Data Quality Rule Recommendation Run",
					"action": "Start Data Quality Rule Recommendation Run",
					"description": "Starts a recommendation run that is used to generate rules when you don't know what rules to write. Glue Data Quality analyzes the data and comes up with recommendations for a potential ruleset. You can then triage the ruleset and modify the generated ruleset to your liking.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun"
						}
					}
				},
				{
					"name": "Start Data Quality Ruleset Evaluation Run",
					"value": "Start Data Quality Ruleset Evaluation Run",
					"action": "Start Data Quality Ruleset Evaluation Run",
					"description": "Once you have a ruleset definition (either recommended or your own), you call this operation to evaluate the ruleset against a data source (Glue table). The evaluation computes results which you can retrieve with the <code>GetDataQualityResult</code> API.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun"
						}
					}
				},
				{
					"name": "Start Export Labels Task Run",
					"value": "Start Export Labels Task Run",
					"action": "Start Export Labels Task Run",
					"description": "Begins an asynchronous task to export all labeled data for a particular transform. This task is the only label-related API call that is not part of the typical active learning workflow. You typically use <code>StartExportLabelsTaskRun</code> when you want to work with all of your existing labels at the same time, such as when you want to remove or change labels that were previously submitted as truth. This API operation accepts the <code>TransformId</code> whose labels you want to export and an Amazon Simple Storage Service (Amazon S3) path to export the labels to. The operation returns a <code>TaskRunId</code>. You can check on the status of your task run by calling the <code>GetMLTaskRun</code> API.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun"
						}
					}
				},
				{
					"name": "Start Import Labels Task Run",
					"value": "Start Import Labels Task Run",
					"action": "Start Import Labels Task Run",
					"description": "<p>Enables you to provide additional labels (examples of truth) to be used to teach the machine learning transform and improve its quality. This API operation is generally used as part of the active learning workflow that starts with the <code>StartMLLabelingSetGenerationTaskRun</code> call and that ultimately results in improving the quality of your machine learning transform. </p> <p>After the <code>StartMLLabelingSetGenerationTaskRun</code> finishes, Glue machine learning will have generated a series of questions for humans to answer. (Answering these questions is often called 'labeling' in the machine learning workflows). In the case of the <code>FindMatches</code> transform, these questions are of the form, “What is the correct way to group these rows together into groups composed entirely of matching records?” After the labeling process is finished, users upload their answers/labels with a call to <code>StartImportLabelsTaskRun</code>. After <code>StartImportLabelsTaskRun</code> finishes, all future runs of the machine learning transform use the new and improved labels and perform a higher-quality transformation.</p> <p>By default, <code>StartMLLabelingSetGenerationTaskRun</code> continually learns from and combines all labels that you upload unless you set <code>Replace</code> to true. If you set <code>Replace</code> to true, <code>StartImportLabelsTaskRun</code> deletes and forgets all previously uploaded labels and learns only from the exact set that you upload. Replacing labels can be helpful if you realize that you previously uploaded incorrect labels, and you believe that they are having a negative effect on your transform quality.</p> <p>You can check on the status of your task run by calling the <code>GetMLTaskRun</code> operation. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun"
						}
					}
				},
				{
					"name": "Start Job Run",
					"value": "Start Job Run",
					"action": "Start Job Run",
					"description": "Starts a job run using a job definition.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.StartJobRun"
						}
					}
				},
				{
					"name": "Start ML Evaluation Task Run",
					"value": "Start ML Evaluation Task Run",
					"action": "Start ML Evaluation Task Run",
					"description": "<p>Starts a task to estimate the quality of the transform. </p> <p>When you provide label sets as examples of truth, Glue machine learning uses some of those examples to learn from them. The rest of the labels are used as a test to estimate quality.</p> <p>Returns a unique identifier for the run. You can call <code>GetMLTaskRun</code> to get more information about the stats of the <code>EvaluationTaskRun</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun"
						}
					}
				},
				{
					"name": "Start ML Labeling Set Generation Task Run",
					"value": "Start ML Labeling Set Generation Task Run",
					"action": "Start ML Labeling Set Generation Task Run",
					"description": "<p>Starts the active learning workflow for your machine learning transform to improve the transform's quality by generating label sets and adding labels.</p> <p>When the <code>StartMLLabelingSetGenerationTaskRun</code> finishes, Glue will have generated a \"labeling set\" or a set of questions for humans to answer.</p> <p>In the case of the <code>FindMatches</code> transform, these questions are of the form, “What is the correct way to group these rows together into groups composed entirely of matching records?” </p> <p>After the labeling process is finished, you can upload your labels with a call to <code>StartImportLabelsTaskRun</code>. After <code>StartImportLabelsTaskRun</code> finishes, all future runs of the machine learning transform will use the new and improved labels and perform a higher-quality transformation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun"
						}
					}
				},
				{
					"name": "Start Trigger",
					"value": "Start Trigger",
					"action": "Start Trigger",
					"description": "Starts an existing trigger. See <a href=\"https://docs.aws.amazon.com/glue/latest/dg/trigger-job.html\">Triggering Jobs</a> for information about how different types of trigger are started.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.StartTrigger"
						}
					}
				},
				{
					"name": "Start Workflow Run",
					"value": "Start Workflow Run",
					"action": "Start Workflow Run",
					"description": "Starts a new run of the specified workflow.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.StartWorkflowRun"
						}
					}
				},
				{
					"name": "Stop Crawler",
					"value": "Stop Crawler",
					"action": "Stop Crawler",
					"description": "If the specified crawler is running, stops the crawl.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.StopCrawler"
						}
					}
				},
				{
					"name": "Stop Crawler Schedule",
					"value": "Stop Crawler Schedule",
					"action": "Stop Crawler Schedule",
					"description": "Sets the schedule state of the specified crawler to <code>NOT_SCHEDULED</code>, but does not stop the crawler if it is already running.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.StopCrawlerSchedule"
						}
					}
				},
				{
					"name": "Stop Session",
					"value": "Stop Session",
					"action": "Stop Session",
					"description": "Stops the session.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.StopSession"
						}
					}
				},
				{
					"name": "Stop Trigger",
					"value": "Stop Trigger",
					"action": "Stop Trigger",
					"description": "Stops a specified trigger.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.StopTrigger"
						}
					}
				},
				{
					"name": "Stop Workflow Run",
					"value": "Stop Workflow Run",
					"action": "Stop Workflow Run",
					"description": "Stops the execution of the specified workflow run.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.StopWorkflowRun"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "Adds tags to a resource. A tag is a label you can assign to an Amazon Web Services resource. In Glue, you can tag only certain resources. For information about what resources you can tag, see <a href=\"https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html\">Amazon Web Services Tags in Glue</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.TagResource"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Removes tags from a resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UntagResource"
						}
					}
				},
				{
					"name": "Update Blueprint",
					"value": "Update Blueprint",
					"action": "Update Blueprint",
					"description": "Updates a registered blueprint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UpdateBlueprint"
						}
					}
				},
				{
					"name": "Update Classifier",
					"value": "Update Classifier",
					"action": "Update Classifier",
					"description": "Modifies an existing classifier (a <code>GrokClassifier</code>, an <code>XMLClassifier</code>, a <code>JsonClassifier</code>, or a <code>CsvClassifier</code>, depending on which field is present).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UpdateClassifier"
						}
					}
				},
				{
					"name": "Update Column Statistics For Partition",
					"value": "Update Column Statistics For Partition",
					"action": "Update Column Statistics For Partition",
					"description": "<p>Creates or updates partition statistics of columns.</p> <p>The Identity and Access Management (IAM) permission required for this operation is <code>UpdatePartition</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition"
						}
					}
				},
				{
					"name": "Update Column Statistics For Table",
					"value": "Update Column Statistics For Table",
					"action": "Update Column Statistics For Table",
					"description": "<p>Creates or updates table statistics of columns.</p> <p>The Identity and Access Management (IAM) permission required for this operation is <code>UpdateTable</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable"
						}
					}
				},
				{
					"name": "Update Connection",
					"value": "Update Connection",
					"action": "Update Connection",
					"description": "Updates a connection definition in the Data Catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UpdateConnection"
						}
					}
				},
				{
					"name": "Update Crawler",
					"value": "Update Crawler",
					"action": "Update Crawler",
					"description": "Updates a crawler. If a crawler is running, you must stop it using <code>StopCrawler</code> before updating it.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UpdateCrawler"
						}
					}
				},
				{
					"name": "Update Crawler Schedule",
					"value": "Update Crawler Schedule",
					"action": "Update Crawler Schedule",
					"description": "Updates the schedule of a crawler using a <code>cron</code> expression. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule"
						}
					}
				},
				{
					"name": "Update Data Quality Ruleset",
					"value": "Update Data Quality Ruleset",
					"action": "Update Data Quality Ruleset",
					"description": "Updates the specified data quality ruleset.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset"
						}
					}
				},
				{
					"name": "Update Database",
					"value": "Update Database",
					"action": "Update Database",
					"description": "Updates an existing database definition in a Data Catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UpdateDatabase"
						}
					}
				},
				{
					"name": "Update Dev Endpoint",
					"value": "Update Dev Endpoint",
					"action": "Update Dev Endpoint",
					"description": "Updates a specified development endpoint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UpdateDevEndpoint"
						}
					}
				},
				{
					"name": "Update Job",
					"value": "Update Job",
					"action": "Update Job",
					"description": "Updates an existing job definition. The previous job definition is completely overwritten by this information.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UpdateJob"
						}
					}
				},
				{
					"name": "Update Job From Source Control",
					"value": "Update Job From Source Control",
					"action": "Update Job From Source Control",
					"description": "<p>Synchronizes a job from the source control repository. This operation takes the job artifacts that are located in the remote repository and updates the Glue internal stores with these artifacts.</p> <p>This API supports optional parameters which take in the repository information.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl"
						}
					}
				},
				{
					"name": "Update ML Transform",
					"value": "Update ML Transform",
					"action": "Update ML Transform",
					"description": "<p>Updates an existing machine learning transform. Call this operation to tune the algorithm parameters to achieve better results.</p> <p>After calling this operation, you can call the <code>StartMLEvaluationTaskRun</code> operation to assess how well your new parameters achieved your goals (such as improving the quality of your machine learning transform, or making it more cost-effective).</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UpdateMLTransform"
						}
					}
				},
				{
					"name": "Update Partition",
					"value": "Update Partition",
					"action": "Update Partition",
					"description": "Updates a partition.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UpdatePartition"
						}
					}
				},
				{
					"name": "Update Registry",
					"value": "Update Registry",
					"action": "Update Registry",
					"description": "Updates an existing registry which is used to hold a collection of schemas. The updated properties relate to the registry, and do not modify any of the schemas within the registry. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UpdateRegistry"
						}
					}
				},
				{
					"name": "Update Schema",
					"value": "Update Schema",
					"action": "Update Schema",
					"description": "<p>Updates the description, compatibility setting, or version checkpoint for a schema set.</p> <p>For updating the compatibility setting, the call will not validate compatibility for the entire set of schema versions with the new compatibility setting. If the value for <code>Compatibility</code> is provided, the <code>VersionNumber</code> (a checkpoint) is also required. The API will validate the checkpoint version number for consistency.</p> <p>If the value for the <code>VersionNumber</code> (checkpoint) is provided, <code>Compatibility</code> is optional and this can be used to set/reset a checkpoint for the schema.</p> <p>This update will happen only if the schema is in the AVAILABLE state.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UpdateSchema"
						}
					}
				},
				{
					"name": "Update Source Control From Job",
					"value": "Update Source Control From Job",
					"action": "Update Source Control From Job",
					"description": "<p>Synchronizes a job to the source control repository. This operation takes the job artifacts from the Glue internal stores and makes a commit to the remote repository that is configured on the job.</p> <p>This API supports optional parameters which take in the repository information.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob"
						}
					}
				},
				{
					"name": "Update Table",
					"value": "Update Table",
					"action": "Update Table",
					"description": "Updates a metadata table in the Data Catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UpdateTable"
						}
					}
				},
				{
					"name": "Update Trigger",
					"value": "Update Trigger",
					"action": "Update Trigger",
					"description": "Updates a trigger definition.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UpdateTrigger"
						}
					}
				},
				{
					"name": "Update User Defined Function",
					"value": "Update User Defined Function",
					"action": "Update User Defined Function",
					"description": "Updates an existing function definition in the Data Catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction"
						}
					}
				},
				{
					"name": "Update Workflow",
					"value": "Update Workflow",
					"action": "Update Workflow",
					"description": "Updates an existing workflow.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSGlue.UpdateWorkflow"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.BatchCreatePartition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Create Partition"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.BatchCreatePartition",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Batch Create Partition",
					"value": "AWSGlue.BatchCreatePartition"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Create Partition"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the catalog in which the partition is to be created. Currently, this should be the Amazon Web Services account ID.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Create Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the metadata database in which the partition is to be created.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Create Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the metadata table in which the partition is to be created.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Create Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Partition Input List",
			"name": "PartitionInputList",
			"type": "json",
			"default": "[\n  {\n    \"Values\": [\n      null\n    ],\n    \"LastAccessTime\": {},\n    \"StorageDescriptor\": {},\n    \"Parameters\": {},\n    \"LastAnalyzedTime\": {}\n  }\n]",
			"description": "A list of <code>PartitionInput</code> structures that define the partitions to be created.",
			"routing": {
				"send": {
					"property": "PartitionInputList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Create Partition"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Create Partition"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.BatchDeleteConnection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Connection"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.BatchDeleteConnection",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Batch Delete Connection",
					"value": "AWSGlue.BatchDeleteConnection"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Connection"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog in which the connections reside. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Connection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connection Name List",
			"name": "ConnectionNameList",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of names of the connections to delete.",
			"routing": {
				"send": {
					"property": "ConnectionNameList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Connection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Connection"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.BatchDeletePartition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Partition"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.BatchDeletePartition",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Batch Delete Partition",
					"value": "AWSGlue.BatchDeletePartition"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Partition"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the partition to be deleted resides. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the catalog database in which the table in question resides.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the table that contains the partitions to be deleted.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Partitions To Delete",
			"name": "PartitionsToDelete",
			"type": "json",
			"default": "[\n  {\n    \"Values\": [\n      null\n    ]\n  }\n]",
			"description": "A list of <code>PartitionInput</code> structures that define the partitions to be deleted.",
			"routing": {
				"send": {
					"property": "PartitionsToDelete",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Partition"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Partition"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.BatchDeleteTable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Table"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.BatchDeleteTable",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Batch Delete Table",
					"value": "AWSGlue.BatchDeleteTable"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Table"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the table resides. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the catalog database in which the tables to delete reside. For Hive compatibility, this name is entirely lowercase.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tables To Delete",
			"name": "TablesToDelete",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of the table to delete.",
			"routing": {
				"send": {
					"property": "TablesToDelete",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Table"
					]
				}
			}
		},
		{
			"displayName": "Transaction ID",
			"name": "TransactionId",
			"type": "string",
			"default": "",
			"description": "The transaction ID at which to delete the table contents.",
			"routing": {
				"send": {
					"property": "TransactionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Table"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Table"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.BatchDeleteTableVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Table Version"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.BatchDeleteTableVersion",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Batch Delete Table Version",
					"value": "AWSGlue.BatchDeleteTableVersion"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Table Version"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Table Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Table Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the table. For Hive compatibility, this name is entirely lowercase.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Table Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Version Ids",
			"name": "VersionIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of the IDs of versions to be deleted. A <code>VersionId</code> is a string representation of an integer. Each version is incremented by 1.",
			"routing": {
				"send": {
					"property": "VersionIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Table Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Table Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.BatchGetBlueprints",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Blueprints"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.BatchGetBlueprints",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Batch Get Blueprints",
					"value": "AWSGlue.BatchGetBlueprints"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Blueprints"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Names",
			"name": "Names",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of blueprint names.",
			"routing": {
				"send": {
					"property": "Names",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Blueprints"
					]
				}
			}
		},
		{
			"displayName": "Include Blueprint",
			"name": "IncludeBlueprint",
			"type": "boolean",
			"default": true,
			"description": "Specifies whether or not to include the blueprint in the response.",
			"routing": {
				"send": {
					"property": "IncludeBlueprint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Blueprints"
					]
				}
			}
		},
		{
			"displayName": "Include Parameter Spec",
			"name": "IncludeParameterSpec",
			"type": "boolean",
			"default": true,
			"description": "Specifies whether or not to include the parameters, as a JSON string, for the blueprint in the response.",
			"routing": {
				"send": {
					"property": "IncludeParameterSpec",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Blueprints"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Blueprints"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.BatchGetCrawlers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Crawlers"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.BatchGetCrawlers",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Batch Get Crawlers",
					"value": "AWSGlue.BatchGetCrawlers"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Crawlers"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Crawler Names",
			"name": "CrawlerNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of crawler names, which might be the names returned from the <code>ListCrawlers</code> operation.",
			"routing": {
				"send": {
					"property": "CrawlerNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Crawlers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Crawlers"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Custom Entity Types"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.BatchGetCustomEntityTypes",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Batch Get Custom Entity Types",
					"value": "AWSGlue.BatchGetCustomEntityTypes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Custom Entity Types"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Names",
			"name": "Names",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of names of the custom patterns that you want to retrieve.",
			"routing": {
				"send": {
					"property": "Names",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Custom Entity Types"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Custom Entity Types"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.BatchGetDataQualityResult",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Data Quality Result"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.BatchGetDataQualityResult",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Batch Get Data Quality Result",
					"value": "AWSGlue.BatchGetDataQualityResult"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Data Quality Result"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Result Ids",
			"name": "ResultIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of unique result IDs for the data quality results.",
			"routing": {
				"send": {
					"property": "ResultIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Data Quality Result"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Data Quality Result"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.BatchGetDevEndpoints",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Dev Endpoints"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.BatchGetDevEndpoints",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Batch Get Dev Endpoints",
					"value": "AWSGlue.BatchGetDevEndpoints"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Dev Endpoints"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Dev Endpoint Names",
			"name": "DevEndpointNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of <code>DevEndpoint</code> names, which might be the names returned from the <code>ListDevEndpoint</code> operation.",
			"routing": {
				"send": {
					"property": "DevEndpointNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Dev Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Dev Endpoints"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.BatchGetJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Jobs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.BatchGetJobs",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Batch Get Jobs",
					"value": "AWSGlue.BatchGetJobs"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Jobs"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Names",
			"name": "JobNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of job names, which might be the names returned from the <code>ListJobs</code> operation.",
			"routing": {
				"send": {
					"property": "JobNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.BatchGetPartition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Partition"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.BatchGetPartition",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Batch Get Partition",
					"value": "AWSGlue.BatchGetPartition"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Partition"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the catalog database where the partitions reside.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the partitions' table.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Partitions To Get",
			"name": "PartitionsToGet",
			"type": "json",
			"default": "[\n  {\n    \"Values\": [\n      null\n    ]\n  }\n]",
			"description": "A list of partition values identifying the partitions to retrieve.",
			"routing": {
				"send": {
					"property": "PartitionsToGet",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Partition"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Partition"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.BatchGetTriggers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Triggers"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.BatchGetTriggers",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Batch Get Triggers",
					"value": "AWSGlue.BatchGetTriggers"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Triggers"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Trigger Names",
			"name": "TriggerNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of trigger names, which may be the names returned from the <code>ListTriggers</code> operation.",
			"routing": {
				"send": {
					"property": "TriggerNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Triggers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Triggers"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.BatchGetWorkflows",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Workflows"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.BatchGetWorkflows",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Batch Get Workflows",
					"value": "AWSGlue.BatchGetWorkflows"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Workflows"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Names",
			"name": "Names",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of workflow names, which may be the names returned from the <code>ListWorkflows</code> operation.",
			"routing": {
				"send": {
					"property": "Names",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Workflows"
					]
				}
			}
		},
		{
			"displayName": "Include Graph",
			"name": "IncludeGraph",
			"type": "boolean",
			"default": true,
			"description": "Specifies whether to include a graph when returning the workflow resource metadata.",
			"routing": {
				"send": {
					"property": "IncludeGraph",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Workflows"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Workflows"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.BatchStopJobRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Stop Job Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.BatchStopJobRun",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Batch Stop Job Run",
					"value": "AWSGlue.BatchStopJobRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Stop Job Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Name",
			"name": "JobName",
			"type": "string",
			"default": "",
			"description": "The name of the job definition for which to stop job runs.",
			"routing": {
				"send": {
					"property": "JobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Stop Job Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Run Ids",
			"name": "JobRunIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of the <code>JobRunIds</code> that should be stopped for that job definition.",
			"routing": {
				"send": {
					"property": "JobRunIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Stop Job Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Stop Job Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.BatchUpdatePartition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Update Partition"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.BatchUpdatePartition",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Batch Update Partition",
					"value": "AWSGlue.BatchUpdatePartition"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Update Partition"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the catalog in which the partition is to be updated. Currently, this should be the Amazon Web Services account ID.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Update Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the metadata database in which the partition is to be updated.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Update Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the metadata table in which the partition is to be updated.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Update Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Entries",
			"name": "Entries",
			"type": "json",
			"default": "[\n  {\n    \"PartitionValueList\": [\n      null\n    ],\n    \"PartitionInput\": {}\n  }\n]",
			"description": "A list of up to 100 <code>BatchUpdatePartitionRequestEntry</code> objects to update.",
			"routing": {
				"send": {
					"property": "Entries",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Update Partition"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Update Partition"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Data Quality Rule Recommendation Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CancelDataQualityRuleRecommendationRun",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Cancel Data Quality Rule Recommendation Run",
					"value": "AWSGlue.CancelDataQualityRuleRecommendationRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Data Quality Rule Recommendation Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Run ID",
			"name": "RunId",
			"type": "string",
			"default": "",
			"description": "The unique run identifier associated with this run.",
			"routing": {
				"send": {
					"property": "RunId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Data Quality Rule Recommendation Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Data Quality Rule Recommendation Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Data Quality Ruleset Evaluation Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CancelDataQualityRulesetEvaluationRun",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Cancel Data Quality Ruleset Evaluation Run",
					"value": "AWSGlue.CancelDataQualityRulesetEvaluationRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Data Quality Ruleset Evaluation Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Run ID",
			"name": "RunId",
			"type": "string",
			"default": "",
			"description": "The unique run identifier associated with this run.",
			"routing": {
				"send": {
					"property": "RunId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Data Quality Ruleset Evaluation Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Data Quality Ruleset Evaluation Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CancelMLTaskRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel ML Task Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CancelMLTaskRun",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Cancel ML Task Run",
					"value": "AWSGlue.CancelMLTaskRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel ML Task Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Transform ID",
			"name": "TransformId",
			"type": "string",
			"default": "",
			"description": "The unique identifier of the machine learning transform.",
			"routing": {
				"send": {
					"property": "TransformId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel ML Task Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Task Run ID",
			"name": "TaskRunId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the task run.",
			"routing": {
				"send": {
					"property": "TaskRunId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel ML Task Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel ML Task Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CancelStatement",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Statement"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CancelStatement",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Cancel Statement",
					"value": "AWSGlue.CancelStatement"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Statement"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Session ID",
			"name": "SessionId",
			"type": "string",
			"default": "",
			"description": "The Session ID of the statement to be cancelled.",
			"routing": {
				"send": {
					"property": "SessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Statement"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "number",
			"default": 0,
			"description": "The ID of the statement to be cancelled.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Statement"
					]
				}
			}
		},
		{
			"displayName": "Request Origin",
			"name": "RequestOrigin",
			"type": "string",
			"default": "",
			"description": "The origin of the request to cancel the statement.",
			"routing": {
				"send": {
					"property": "RequestOrigin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Statement"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Statement"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Check Schema Version Validity"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CheckSchemaVersionValidity",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Check Schema Version Validity",
					"value": "AWSGlue.CheckSchemaVersionValidity"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Check Schema Version Validity"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data Format",
			"name": "DataFormat",
			"type": "options",
			"default": "AVRO",
			"description": "The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.",
			"options": [
				{
					"name": "AVRO",
					"value": "AVRO"
				},
				{
					"name": "JSON",
					"value": "JSON"
				},
				{
					"name": "PROTOBUF",
					"value": "PROTOBUF"
				}
			],
			"routing": {
				"send": {
					"property": "DataFormat",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Check Schema Version Validity"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Schema Definition",
			"name": "SchemaDefinition",
			"type": "string",
			"default": "",
			"description": "The definition of the schema that has to be validated.",
			"routing": {
				"send": {
					"property": "SchemaDefinition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Check Schema Version Validity"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Check Schema Version Validity"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CreateBlueprint",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Blueprint"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CreateBlueprint",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Create Blueprint",
					"value": "AWSGlue.CreateBlueprint"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Blueprint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the blueprint.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Blueprint"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the blueprint.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Blueprint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Blueprint Location",
			"name": "BlueprintLocation",
			"type": "string",
			"default": "",
			"description": "Specifies a path in Amazon S3 where the blueprint is published.",
			"routing": {
				"send": {
					"property": "BlueprintLocation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Blueprint"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags to be applied to this blueprint.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Blueprint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Blueprint"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CreateClassifier",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Classifier"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CreateClassifier",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Create Classifier",
					"value": "AWSGlue.CreateClassifier"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Classifier"
					]
				}
			}
		},
		{
			"displayName": "Grok Classifier",
			"name": "GrokClassifier",
			"type": "json",
			"default": "{\n  \"Name\": {},\n  \"GrokPattern\": {},\n  \"CustomPatterns\": {}\n}",
			"description": "A <code>GrokClassifier</code> object specifying the classifier to create.",
			"routing": {
				"send": {
					"property": "GrokClassifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Classifier"
					]
				}
			}
		},
		{
			"displayName": "XML Classifier",
			"name": "XMLClassifier",
			"type": "json",
			"default": "{\n  \"Name\": {},\n  \"RowTag\": {}\n}",
			"description": "An <code>XMLClassifier</code> object specifying the classifier to create.",
			"routing": {
				"send": {
					"property": "XMLClassifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Classifier"
					]
				}
			}
		},
		{
			"displayName": "JSON Classifier",
			"name": "JsonClassifier",
			"type": "json",
			"default": "{\n  \"JsonPath\": {}\n}",
			"description": "A <code>JsonClassifier</code> object specifying the classifier to create.",
			"routing": {
				"send": {
					"property": "JsonClassifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Classifier"
					]
				}
			}
		},
		{
			"displayName": "CSV Classifier",
			"name": "CsvClassifier",
			"type": "json",
			"default": "{\n  \"Delimiter\": {},\n  \"QuoteSymbol\": {},\n  \"ContainsHeader\": {},\n  \"Header\": {},\n  \"DisableValueTrimming\": {},\n  \"AllowSingleColumn\": {},\n  \"CustomDatatypeConfigured\": {},\n  \"CustomDatatypes\": {}\n}",
			"description": "A <code>CsvClassifier</code> object specifying the classifier to create.",
			"routing": {
				"send": {
					"property": "CsvClassifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Classifier"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Classifier"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CreateConnection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CreateConnection",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Create Connection",
					"value": "AWSGlue.CreateConnection"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog in which to create the connection. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connection Input",
			"name": "ConnectionInput",
			"type": "json",
			"default": "{\n  \"Description\": {},\n  \"ConnectionType\": {},\n  \"MatchCriteria\": {},\n  \"ConnectionProperties\": {},\n  \"PhysicalConnectionRequirements\": {}\n}",
			"description": "A <code>ConnectionInput</code> object defining the connection to create.",
			"routing": {
				"send": {
					"property": "ConnectionInput",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags you assign to the connection.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CreateCrawler",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Crawler"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CreateCrawler",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Create Crawler",
					"value": "AWSGlue.CreateCrawler"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Crawler"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "Name of the new crawler.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Crawler"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Role",
			"name": "Role",
			"type": "string",
			"default": "",
			"description": "The IAM role or Amazon Resource Name (ARN) of an IAM role used by the new crawler to access customer resources.",
			"routing": {
				"send": {
					"property": "Role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Crawler"
					]
				}
			}
		},
		{
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The Glue database where results are written, such as: <code>arn:aws:daylight:us-east-1::database/sometable/*</code>.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Crawler"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the new crawler.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Crawler"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Targets",
			"name": "Targets",
			"type": "json",
			"default": "{\n  \"S3Targets\": [\n    {\n      \"Path\": {},\n      \"Exclusions\": {},\n      \"ConnectionName\": {},\n      \"SampleSize\": {},\n      \"EventQueueArn\": {},\n      \"DlqEventQueueArn\": {}\n    }\n  ],\n  \"JdbcTargets\": {},\n  \"MongoDBTargets\": {},\n  \"DynamoDBTargets\": {},\n  \"CatalogTargets\": {},\n  \"DeltaTargets\": {}\n}",
			"description": "A list of collection of targets to crawl.",
			"routing": {
				"send": {
					"property": "Targets",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Crawler"
					]
				}
			}
		},
		{
			"displayName": "Schedule",
			"name": "Schedule",
			"type": "string",
			"default": "",
			"description": "A <code>cron</code> expression used to specify the schedule (see <a href=\"https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html\">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.",
			"routing": {
				"send": {
					"property": "Schedule",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Crawler"
					]
				}
			}
		},
		{
			"displayName": "Classifiers",
			"name": "Classifiers",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of custom classifiers that the user has registered. By default, all built-in classifiers are included in a crawl, but these custom classifiers always override the default classifiers for a given classification.",
			"routing": {
				"send": {
					"property": "Classifiers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Crawler"
					]
				}
			}
		},
		{
			"displayName": "Table Prefix",
			"name": "TablePrefix",
			"type": "string",
			"default": "",
			"description": "The table prefix used for catalog tables that are created.",
			"routing": {
				"send": {
					"property": "TablePrefix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Crawler"
					]
				}
			}
		},
		{
			"displayName": "Schema Change Policy",
			"name": "SchemaChangePolicy",
			"type": "json",
			"default": "{\n  \"DeleteBehavior\": {}\n}",
			"description": "The policy for the crawler's update and deletion behavior.",
			"routing": {
				"send": {
					"property": "SchemaChangePolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Crawler"
					]
				}
			}
		},
		{
			"displayName": "Recrawl Policy",
			"name": "RecrawlPolicy",
			"type": "json",
			"default": "{}",
			"description": "A policy that specifies whether to crawl the entire dataset again, or to crawl only folders that were added since the last crawler run.",
			"routing": {
				"send": {
					"property": "RecrawlPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Crawler"
					]
				}
			}
		},
		{
			"displayName": "Lineage Configuration",
			"name": "LineageConfiguration",
			"type": "json",
			"default": "{}",
			"description": "Specifies data lineage configuration settings for the crawler.",
			"routing": {
				"send": {
					"property": "LineageConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Crawler"
					]
				}
			}
		},
		{
			"displayName": "Lake Formation Configuration",
			"name": "LakeFormationConfiguration",
			"type": "json",
			"default": "{\n  \"AccountId\": {}\n}",
			"description": "Specifies Lake Formation configuration settings for the crawler.",
			"routing": {
				"send": {
					"property": "LakeFormationConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Crawler"
					]
				}
			}
		},
		{
			"displayName": "Configuration",
			"name": "Configuration",
			"type": "string",
			"default": "",
			"description": "Crawler configuration information. This versioned JSON string allows users to specify aspects of a crawler's behavior. For more information, see <a href=\"https://docs.aws.amazon.com/glue/latest/dg/crawler-configuration.html\">Setting crawler configuration options</a>.",
			"routing": {
				"send": {
					"property": "Configuration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Crawler"
					]
				}
			}
		},
		{
			"displayName": "Crawler Security Configuration",
			"name": "CrawlerSecurityConfiguration",
			"type": "string",
			"default": "",
			"description": "The name of the <code>SecurityConfiguration</code> structure to be used by this crawler.",
			"routing": {
				"send": {
					"property": "CrawlerSecurityConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Crawler"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags to use with this crawler request. You may use tags to limit access to the crawler. For more information about tags in Glue, see <a href=\"https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html\">Amazon Web Services Tags in Glue</a> in the developer guide.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Crawler"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Crawler"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CreateCustomEntityType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Custom Entity Type"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CreateCustomEntityType",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Create Custom Entity Type",
					"value": "AWSGlue.CreateCustomEntityType"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Custom Entity Type"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A name for the custom pattern that allows it to be retrieved or deleted later. This name must be unique per Amazon Web Services account.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Custom Entity Type"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Regex String",
			"name": "RegexString",
			"type": "string",
			"default": "",
			"description": "A regular expression string that is used for detecting sensitive data in a custom pattern.",
			"routing": {
				"send": {
					"property": "RegexString",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Custom Entity Type"
					]
				}
			}
		},
		{
			"displayName": "Context Words",
			"name": "ContextWords",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>A list of context words. If none of these context words are found within the vicinity of the regular expression the data will not be detected as sensitive data.</p> <p>If no context words are passed only a regular expression is checked.</p>",
			"routing": {
				"send": {
					"property": "ContextWords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Custom Entity Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Custom Entity Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CreateDataQualityRuleset",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Data Quality Ruleset"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CreateDataQualityRuleset",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Create Data Quality Ruleset",
					"value": "AWSGlue.CreateDataQualityRuleset"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Data Quality Ruleset"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A unique name for the data quality ruleset.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Data Quality Ruleset"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the data quality ruleset.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Data Quality Ruleset"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Ruleset",
			"name": "Ruleset",
			"type": "string",
			"default": "",
			"description": "A Data Quality Definition Language (DQDL) ruleset. For more information, see the Glue developer guide.",
			"routing": {
				"send": {
					"property": "Ruleset",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Data Quality Ruleset"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "A list of tags applied to the data quality ruleset.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Data Quality Ruleset"
					]
				}
			}
		},
		{
			"displayName": "Target Table",
			"name": "TargetTable",
			"type": "json",
			"default": "{\n  \"DatabaseName\": {}\n}",
			"description": "A target table associated with the data quality ruleset.",
			"routing": {
				"send": {
					"property": "TargetTable",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Data Quality Ruleset"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "Used for idempotency and is recommended to be set to a random ID (such as a UUID) to avoid creating or starting multiple instances of the same resource.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Data Quality Ruleset"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Data Quality Ruleset"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CreateDatabase",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Database"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CreateDatabase",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Create Database",
					"value": "AWSGlue.CreateDatabase"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Database"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog in which to create the database. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Database"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Input",
			"name": "DatabaseInput",
			"type": "json",
			"default": "{\n  \"Description\": {},\n  \"LocationUri\": {},\n  \"Parameters\": {},\n  \"CreateTableDefaultPermissions\": {},\n  \"TargetDatabase\": {},\n  \"FederatedDatabase\": {}\n}",
			"description": "The metadata for the database.",
			"routing": {
				"send": {
					"property": "DatabaseInput",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Database"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags you assign to the database.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Database"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Database"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CreateDevEndpoint",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CreateDevEndpoint",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Create Dev Endpoint",
					"value": "AWSGlue.CreateDevEndpoint"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dev Endpoint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Endpoint Name",
			"name": "EndpointName",
			"type": "string",
			"default": "",
			"description": "The name to be assigned to the new <code>DevEndpoint</code>.",
			"routing": {
				"send": {
					"property": "EndpointName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dev Endpoint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Role Arn",
			"name": "RoleArn",
			"type": "string",
			"default": "",
			"description": "The IAM role for the <code>DevEndpoint</code>.",
			"routing": {
				"send": {
					"property": "RoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Security Group Ids",
			"name": "SecurityGroupIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Security group IDs for the security groups to be used by the new <code>DevEndpoint</code>.",
			"routing": {
				"send": {
					"property": "SecurityGroupIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Subnet ID",
			"name": "SubnetId",
			"type": "string",
			"default": "",
			"description": "The subnet ID for the new <code>DevEndpoint</code> to use.",
			"routing": {
				"send": {
					"property": "SubnetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Public Key",
			"name": "PublicKey",
			"type": "string",
			"default": "",
			"description": "The public key to be used by this <code>DevEndpoint</code> for authentication. This attribute is provided for backward compatibility because the recommended attribute to use is public keys.",
			"routing": {
				"send": {
					"property": "PublicKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Public Keys",
			"name": "PublicKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>A list of public keys to be used by the development endpoints for authentication. The use of this attribute is preferred over a single public key because the public keys allow you to have a different private key per client.</p> <note> <p>If you previously created an endpoint with a public key, you must remove that key to be able to set a list of public keys. Call the <code>UpdateDevEndpoint</code> API with the public key content in the <code>deletePublicKeys</code> attribute, and the list of new keys in the <code>addPublicKeys</code> attribute.</p> </note>",
			"routing": {
				"send": {
					"property": "PublicKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Number Of Nodes",
			"name": "NumberOfNodes",
			"type": "number",
			"default": 0,
			"description": "The number of Glue Data Processing Units (DPUs) to allocate to this <code>DevEndpoint</code>.",
			"routing": {
				"send": {
					"property": "NumberOfNodes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Worker Type",
			"name": "WorkerType",
			"type": "options",
			"default": "Standard",
			"description": "<p>The type of predefined worker that is allocated to the development endpoint. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPU, 16 GB of memory, 64 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPU, 32 GB of memory, 128 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> </ul> <p>Known issue: when a development endpoint is created with the <code>G.2X</code> <code>WorkerType</code> configuration, the Spark drivers for the development endpoint will run on 4 vCPU, 16 GB of memory, and a 64 GB disk. </p>",
			"options": [
				{
					"name": "Standard",
					"value": "Standard"
				},
				{
					"name": "G 1 X",
					"value": "G.1X"
				},
				{
					"name": "G 2 X",
					"value": "G.2X"
				},
				{
					"name": "G 025 X",
					"value": "G.025X"
				}
			],
			"routing": {
				"send": {
					"property": "WorkerType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Glue Version",
			"name": "GlueVersion",
			"type": "string",
			"default": "",
			"description": "<p>Glue version determines the versions of Apache Spark and Python that Glue supports. The Python version indicates the version supported for running your ETL scripts on development endpoints. </p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href=\"https://docs.aws.amazon.com/glue/latest/dg/add-job.html\">Glue version</a> in the developer guide.</p> <p>Development endpoints that are created without specifying a Glue version default to Glue 0.9.</p> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>",
			"routing": {
				"send": {
					"property": "GlueVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Number Of Workers",
			"name": "NumberOfWorkers",
			"type": "number",
			"default": 0,
			"description": "<p>The number of workers of a defined <code>workerType</code> that are allocated to the development endpoint.</p> <p>The maximum number of workers you can define are 299 for <code>G.1X</code>, and 149 for <code>G.2X</code>. </p>",
			"routing": {
				"send": {
					"property": "NumberOfWorkers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Extra Python Libs S 3 Path",
			"name": "ExtraPythonLibsS3Path",
			"type": "string",
			"default": "",
			"description": "<p>The paths to one or more Python libraries in an Amazon S3 bucket that should be loaded in your <code>DevEndpoint</code>. Multiple values must be complete paths separated by a comma.</p> <note> <p>You can only use pure Python libraries with a <code>DevEndpoint</code>. Libraries that rely on C extensions, such as the <a href=\"http://pandas.pydata.org/\">pandas</a> Python data analysis library, are not yet supported.</p> </note>",
			"routing": {
				"send": {
					"property": "ExtraPythonLibsS3Path",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Extra Jars S 3 Path",
			"name": "ExtraJarsS3Path",
			"type": "string",
			"default": "",
			"description": "The path to one or more Java <code>.jar</code> files in an S3 bucket that should be loaded in your <code>DevEndpoint</code>.",
			"routing": {
				"send": {
					"property": "ExtraJarsS3Path",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Security Configuration",
			"name": "SecurityConfiguration",
			"type": "string",
			"default": "",
			"description": "The name of the <code>SecurityConfiguration</code> structure to be used with this <code>DevEndpoint</code>.",
			"routing": {
				"send": {
					"property": "SecurityConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags to use with this DevEndpoint. You may use tags to limit access to the DevEndpoint. For more information about tags in Glue, see <a href=\"https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html\">Amazon Web Services Tags in Glue</a> in the developer guide.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Arguments",
			"name": "Arguments",
			"type": "json",
			"default": "{}",
			"description": "A map of arguments used to configure the <code>DevEndpoint</code>.",
			"routing": {
				"send": {
					"property": "Arguments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CreateJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CreateJob",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Create Job",
					"value": "AWSGlue.CreateJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name you assign to this job definition. It must be unique in your account.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "Description of the job being defined.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Log Uri",
			"name": "LogUri",
			"type": "string",
			"default": "",
			"description": "This field is reserved for future use.",
			"routing": {
				"send": {
					"property": "LogUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Role",
			"name": "Role",
			"type": "string",
			"default": "",
			"description": "The name or Amazon Resource Name (ARN) of the IAM role associated with this job.",
			"routing": {
				"send": {
					"property": "Role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Execution Property",
			"name": "ExecutionProperty",
			"type": "json",
			"default": "{}",
			"description": "An <code>ExecutionProperty</code> specifying the maximum number of concurrent runs allowed for this job.",
			"routing": {
				"send": {
					"property": "ExecutionProperty",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Command",
			"name": "Command",
			"type": "json",
			"default": "{\n  \"ScriptLocation\": {},\n  \"PythonVersion\": {}\n}",
			"description": "The <code>JobCommand</code> that runs this job.",
			"routing": {
				"send": {
					"property": "Command",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Default Arguments",
			"name": "DefaultArguments",
			"type": "json",
			"default": "{}",
			"description": "<p>The default arguments for this job.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href=\"https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html\">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the key-value pairs that Glue consumes to set up your job, see the <a href=\"https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html\">Special Parameters Used by Glue</a> topic in the developer guide.</p>",
			"routing": {
				"send": {
					"property": "DefaultArguments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Non Overridable Arguments",
			"name": "NonOverridableArguments",
			"type": "json",
			"default": "{}",
			"description": "Non-overridable arguments for this job, specified as name-value pairs.",
			"routing": {
				"send": {
					"property": "NonOverridableArguments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Connections",
			"name": "Connections",
			"type": "json",
			"default": "{\n  \"Connections\": [\n    null\n  ]\n}",
			"description": "The connections used for this job.",
			"routing": {
				"send": {
					"property": "Connections",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Max Retries",
			"name": "MaxRetries",
			"type": "number",
			"default": 0,
			"description": "The maximum number of times to retry this job if it fails.",
			"routing": {
				"send": {
					"property": "MaxRetries",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Allocated Capacity",
			"name": "AllocatedCapacity",
			"type": "number",
			"default": 0,
			"description": "<p>This parameter is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) to allocate to this Job. You can allocate a minimum of 2 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href=\"https://aws.amazon.com/glue/pricing/\">Glue pricing page</a>.</p>This property is deprecated, use MaxCapacity instead.",
			"routing": {
				"send": {
					"property": "AllocatedCapacity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Timeout",
			"name": "Timeout",
			"type": "number",
			"default": 0,
			"description": "The job timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).",
			"routing": {
				"send": {
					"property": "Timeout",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Max Capacity",
			"name": "MaxCapacity",
			"type": "number",
			"default": 0,
			"description": "<p>For Glue version 1.0 or earlier jobs, using the standard worker type, the number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href=\"https://aws.amazon.com/glue/pricing/\">Glue pricing page</a>.</p> <p>Do not set <code>Max Capacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job or an Apache Spark ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>=\"pythonshell\"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>=\"glueetl\") or Apache Spark streaming ETL job (<code>JobCommand.Name</code>=\"gluestreaming\"), you can allocate a minimum of 2 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul> <p>For Glue version 2.0 jobs, you cannot instead specify a <code>Maximum capacity</code>. Instead, you should specify a <code>Worker type</code> and the <code>Number of workers</code>.</p>",
			"routing": {
				"send": {
					"property": "MaxCapacity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Security Configuration",
			"name": "SecurityConfiguration",
			"type": "string",
			"default": "",
			"description": "The name of the <code>SecurityConfiguration</code> structure to be used with this job.",
			"routing": {
				"send": {
					"property": "SecurityConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags to use with this job. You may use tags to limit access to the job. For more information about tags in Glue, see <a href=\"https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html\">Amazon Web Services Tags in Glue</a> in the developer guide.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Notification Property",
			"name": "NotificationProperty",
			"type": "json",
			"default": "{}",
			"description": "Specifies configuration properties of a job notification.",
			"routing": {
				"send": {
					"property": "NotificationProperty",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Glue Version",
			"name": "GlueVersion",
			"type": "string",
			"default": "",
			"description": "<p>Glue version determines the versions of Apache Spark and Python that Glue supports. The Python version indicates the version supported for jobs of type Spark. </p> <p>For more information about the available Glue versions and corresponding Spark and Python versions, see <a href=\"https://docs.aws.amazon.com/glue/latest/dg/add-job.html\">Glue version</a> in the developer guide.</p> <p>Jobs that are created without specifying a Glue version default to Glue 0.9.</p>",
			"routing": {
				"send": {
					"property": "GlueVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Number Of Workers",
			"name": "NumberOfWorkers",
			"type": "number",
			"default": 0,
			"description": "The number of workers of a defined <code>workerType</code> that are allocated when a job runs.",
			"routing": {
				"send": {
					"property": "NumberOfWorkers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Worker Type",
			"name": "WorkerType",
			"type": "options",
			"default": "Standard",
			"description": "<p>The type of predefined worker that is allocated when a job runs. Accepts a value of Standard, G.1X, G.2X, or G.025X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPU, 16 GB of memory, 64 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPU, 32 GB of memory, 128 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPU, 4 GB of memory, 64 GB disk), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> </ul>",
			"options": [
				{
					"name": "Standard",
					"value": "Standard"
				},
				{
					"name": "G 1 X",
					"value": "G.1X"
				},
				{
					"name": "G 2 X",
					"value": "G.2X"
				},
				{
					"name": "G 025 X",
					"value": "G.025X"
				}
			],
			"routing": {
				"send": {
					"property": "WorkerType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Code Gen Configuration Nodes",
			"name": "CodeGenConfigurationNodes",
			"type": "json",
			"default": "{}",
			"description": "The representation of a directed acyclic graph on which both the Glue Studio visual component and Glue Studio code generation is based.",
			"routing": {
				"send": {
					"property": "CodeGenConfigurationNodes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Execution Class",
			"name": "ExecutionClass",
			"type": "options",
			"default": "FLEX",
			"description": "<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution-class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>",
			"options": [
				{
					"name": "FLEX",
					"value": "FLEX"
				},
				{
					"name": "STANDARD",
					"value": "STANDARD"
				}
			],
			"routing": {
				"send": {
					"property": "ExecutionClass",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Source Control Details",
			"name": "SourceControlDetails",
			"type": "json",
			"default": "{\n  \"Repository\": {},\n  \"Owner\": {},\n  \"Branch\": {},\n  \"Folder\": {},\n  \"LastCommitId\": {},\n  \"AuthStrategy\": {},\n  \"AuthToken\": {}\n}",
			"description": "The details for a source control configuration for a job, allowing synchronization of job artifacts to or from a remote repository.",
			"routing": {
				"send": {
					"property": "SourceControlDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CreateMLTransform",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create ML Transform"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CreateMLTransform",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Create ML Transform",
					"value": "AWSGlue.CreateMLTransform"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create ML Transform"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The unique name that you give the transform when you create it.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the machine learning transform that is being defined. The default is an empty string.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create ML Transform"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input Record Tables",
			"name": "InputRecordTables",
			"type": "json",
			"default": "[\n  {\n    \"TableName\": {},\n    \"CatalogId\": {},\n    \"ConnectionName\": {},\n    \"AdditionalOptions\": {}\n  }\n]",
			"description": "A list of Glue table definitions used by the transform.",
			"routing": {
				"send": {
					"property": "InputRecordTables",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create ML Transform"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Parameters",
			"name": "Parameters",
			"type": "json",
			"default": "{\n  \"FindMatchesParameters\": {}\n}",
			"description": "The algorithmic parameters that are specific to the transform type used. Conditionally dependent on the transform type.",
			"routing": {
				"send": {
					"property": "Parameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create ML Transform"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Role",
			"name": "Role",
			"type": "string",
			"default": "",
			"description": "<p>The name or Amazon Resource Name (ARN) of the IAM role with the required permissions. The required permissions include both Glue service role permissions to Glue resources, and Amazon S3 permissions required by the transform. </p> <ul> <li> <p>This role needs Glue service role permissions to allow access to resources in Glue. See <a href=\"https://docs.aws.amazon.com/glue/latest/dg/attach-policy-iam-user.html\">Attach a Policy to IAM Users That Access Glue</a>.</p> </li> <li> <p>This role needs permission to your Amazon Simple Storage Service (Amazon S3) sources, targets, temporary directory, scripts, and any libraries used by the task run for this transform.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "Role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Glue Version",
			"name": "GlueVersion",
			"type": "string",
			"default": "",
			"description": "This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href=\"https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions\">Glue Versions</a> in the developer guide.",
			"routing": {
				"send": {
					"property": "GlueVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Max Capacity",
			"name": "MaxCapacity",
			"type": "number",
			"default": 0,
			"description": "<p>The number of Glue data processing units (DPUs) that are allocated to task runs for this transform. You can allocate from 2 to 100 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href=\"https://aws.amazon.com/glue/pricing/\">Glue pricing page</a>. </p> <p> <code>MaxCapacity</code> is a mutually exclusive option with <code>NumberOfWorkers</code> and <code>WorkerType</code>.</p> <ul> <li> <p>If either <code>NumberOfWorkers</code> or <code>WorkerType</code> is set, then <code>MaxCapacity</code> cannot be set.</p> </li> <li> <p>If <code>MaxCapacity</code> is set then neither <code>NumberOfWorkers</code> or <code>WorkerType</code> can be set.</p> </li> <li> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p> </li> <li> <p> <code>MaxCapacity</code> and <code>NumberOfWorkers</code> must both be at least 1.</p> </li> </ul> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p>",
			"routing": {
				"send": {
					"property": "MaxCapacity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Worker Type",
			"name": "WorkerType",
			"type": "options",
			"default": "Standard",
			"description": "<p>The type of predefined worker that is allocated when this task runs. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 64GB disk, and 1 executor per worker.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker provides 8 vCPU, 32 GB of memory and a 128GB disk, and 1 executor per worker.</p> </li> </ul> <p> <code>MaxCapacity</code> is a mutually exclusive option with <code>NumberOfWorkers</code> and <code>WorkerType</code>.</p> <ul> <li> <p>If either <code>NumberOfWorkers</code> or <code>WorkerType</code> is set, then <code>MaxCapacity</code> cannot be set.</p> </li> <li> <p>If <code>MaxCapacity</code> is set then neither <code>NumberOfWorkers</code> or <code>WorkerType</code> can be set.</p> </li> <li> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p> </li> <li> <p> <code>MaxCapacity</code> and <code>NumberOfWorkers</code> must both be at least 1.</p> </li> </ul>",
			"options": [
				{
					"name": "Standard",
					"value": "Standard"
				},
				{
					"name": "G 1 X",
					"value": "G.1X"
				},
				{
					"name": "G 2 X",
					"value": "G.2X"
				},
				{
					"name": "G 025 X",
					"value": "G.025X"
				}
			],
			"routing": {
				"send": {
					"property": "WorkerType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Number Of Workers",
			"name": "NumberOfWorkers",
			"type": "number",
			"default": 0,
			"description": "<p>The number of workers of a defined <code>workerType</code> that are allocated when this task runs.</p> <p>If <code>WorkerType</code> is set, then <code>NumberOfWorkers</code> is required (and vice versa).</p>",
			"routing": {
				"send": {
					"property": "NumberOfWorkers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Timeout",
			"name": "Timeout",
			"type": "number",
			"default": 0,
			"description": "The timeout of the task run for this transform in minutes. This is the maximum time that a task run for this transform can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).",
			"routing": {
				"send": {
					"property": "Timeout",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Max Retries",
			"name": "MaxRetries",
			"type": "number",
			"default": 0,
			"description": "The maximum number of times to retry a task for this transform after a task run fails.",
			"routing": {
				"send": {
					"property": "MaxRetries",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags to use with this machine learning transform. You may use tags to limit access to the machine learning transform. For more information about tags in Glue, see <a href=\"https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html\">Amazon Web Services Tags in Glue</a> in the developer guide.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Transform Encryption",
			"name": "TransformEncryption",
			"type": "json",
			"default": "{\n  \"MlUserDataEncryption\": {\n    \"MlUserDataEncryptionMode\": {},\n    \"KmsKeyId\": {}\n  },\n  \"TaskRunSecurityConfigurationName\": {}\n}",
			"description": "The encryption-at-rest settings of the transform that apply to accessing user data. Machine learning transforms can access user data encrypted in Amazon S3 using KMS.",
			"routing": {
				"send": {
					"property": "TransformEncryption",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create ML Transform"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CreatePartition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Partition"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CreatePartition",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Create Partition",
					"value": "AWSGlue.CreatePartition"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Partition"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The Amazon Web Services account ID of the catalog in which the partition is to be created.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the metadata database in which the partition is to be created.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the metadata table in which the partition is to be created.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Partition Input",
			"name": "PartitionInput",
			"type": "json",
			"default": "{\n  \"Values\": [\n    null\n  ],\n  \"LastAccessTime\": {},\n  \"StorageDescriptor\": {},\n  \"Parameters\": {},\n  \"LastAnalyzedTime\": {}\n}",
			"description": "A <code>PartitionInput</code> structure defining the partition to be created.",
			"routing": {
				"send": {
					"property": "PartitionInput",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Partition"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Partition"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CreatePartitionIndex",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Partition Index"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CreatePartitionIndex",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Create Partition Index",
					"value": "AWSGlue.CreatePartitionIndex"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Partition Index"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The catalog ID where the table resides.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Partition Index"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "Specifies the name of a database in which you want to create a partition index.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Partition Index"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "Specifies the name of a table in which you want to create a partition index.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Partition Index"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Partition Index",
			"name": "PartitionIndex",
			"type": "json",
			"default": "{\n  \"Keys\": [\n    null\n  ],\n  \"IndexName\": {}\n}",
			"description": "Specifies a <code>PartitionIndex</code> structure to create a partition index in an existing table.",
			"routing": {
				"send": {
					"property": "PartitionIndex",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Partition Index"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Partition Index"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CreateRegistry",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Registry"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CreateRegistry",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Create Registry",
					"value": "AWSGlue.CreateRegistry"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Registry"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Registry Name",
			"name": "RegistryName",
			"type": "string",
			"default": "",
			"description": "Name of the registry to be created of max length of 255, and may only contain letters, numbers, hyphen, underscore, dollar sign, or hash mark. No whitespace.",
			"routing": {
				"send": {
					"property": "RegistryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Registry"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the registry. If description is not provided, there will not be any default value for this.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Registry"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "Amazon Web Services tags that contain a key value pair and may be searched by console, command line, or API.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Registry"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Registry"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CreateSchema",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Schema"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CreateSchema",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Create Schema",
					"value": "AWSGlue.CreateSchema"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Schema"
					]
				}
			}
		},
		{
			"displayName": "Registry ID",
			"name": "RegistryId",
			"type": "json",
			"default": "{\n  \"RegistryArn\": {}\n}",
			"description": " This is a wrapper shape to contain the registry identity fields. If this is not provided, the default registry will be used. The ARN format for the same will be: <code>arn:aws:glue:us-east-2:&lt;customer id&gt;:registry/default-registry:random-5-letter-id</code>.",
			"routing": {
				"send": {
					"property": "RegistryId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Schema"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Schema Name",
			"name": "SchemaName",
			"type": "string",
			"default": "",
			"description": "Name of the schema to be created of max length of 255, and may only contain letters, numbers, hyphen, underscore, dollar sign, or hash mark. No whitespace.",
			"routing": {
				"send": {
					"property": "SchemaName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Schema"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data Format",
			"name": "DataFormat",
			"type": "options",
			"default": "AVRO",
			"description": "The data format of the schema definition. Currently <code>AVRO</code>, <code>JSON</code> and <code>PROTOBUF</code> are supported.",
			"options": [
				{
					"name": "AVRO",
					"value": "AVRO"
				},
				{
					"name": "JSON",
					"value": "JSON"
				},
				{
					"name": "PROTOBUF",
					"value": "PROTOBUF"
				}
			],
			"routing": {
				"send": {
					"property": "DataFormat",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Schema"
					]
				}
			}
		},
		{
			"displayName": "Compatibility",
			"name": "Compatibility",
			"type": "options",
			"default": "NONE",
			"description": "<p>The compatibility mode of the schema. The possible values are:</p> <ul> <li> <p> <i>NONE</i>: No compatibility mode applies. You can use this choice in development scenarios or if you do not know the compatibility mode that you want to apply to schemas. Any new version added will be accepted without undergoing a compatibility check.</p> </li> <li> <p> <i>DISABLED</i>: This compatibility choice prevents versioning for a particular schema. You can use this choice to prevent future versioning of a schema.</p> </li> <li> <p> <i>BACKWARD</i>: This compatibility choice is recommended as it allows data receivers to read both the current and one previous schema version. This means that for instance, a new schema version cannot drop data fields or change the type of these fields, so they can't be read by readers using the previous version.</p> </li> <li> <p> <i>BACKWARD_ALL</i>: This compatibility choice allows data receivers to read both the current and all previous schema versions. You can use this choice when you need to delete fields or add optional fields, and check compatibility against all previous schema versions. </p> </li> <li> <p> <i>FORWARD</i>: This compatibility choice allows data receivers to read both the current and one next schema version, but not necessarily later versions. You can use this choice when you need to add fields or delete optional fields, but only check compatibility against the last schema version.</p> </li> <li> <p> <i>FORWARD_ALL</i>: This compatibility choice allows data receivers to read written by producers of any new registered schema. You can use this choice when you need to add fields or delete optional fields, and check compatibility against all previous schema versions.</p> </li> <li> <p> <i>FULL</i>: This compatibility choice allows data receivers to read data written by producers using the previous or next version of the schema, but not necessarily earlier or later versions. You can use this choice when you need to add or remove optional fields, but only check compatibility against the last schema version.</p> </li> <li> <p> <i>FULL_ALL</i>: This compatibility choice allows data receivers to read data written by producers using all previous schema versions. You can use this choice when you need to add or remove optional fields, and check compatibility against all previous schema versions.</p> </li> </ul>",
			"options": [
				{
					"name": "NONE",
					"value": "NONE"
				},
				{
					"name": "DISABLED",
					"value": "DISABLED"
				},
				{
					"name": "BACKWARD",
					"value": "BACKWARD"
				},
				{
					"name": "BACKWARD ALL",
					"value": "BACKWARD_ALL"
				},
				{
					"name": "FORWARD",
					"value": "FORWARD"
				},
				{
					"name": "FORWARD ALL",
					"value": "FORWARD_ALL"
				},
				{
					"name": "FULL",
					"value": "FULL"
				},
				{
					"name": "FULL ALL",
					"value": "FULL_ALL"
				}
			],
			"routing": {
				"send": {
					"property": "Compatibility",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Schema"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "An optional description of the schema. If description is not provided, there will not be any automatic default value for this.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Schema"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "Amazon Web Services tags that contain a key value pair and may be searched by console, command line, or API. If specified, follows the Amazon Web Services tags-on-create pattern.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Schema"
					]
				}
			}
		},
		{
			"displayName": "Schema Definition",
			"name": "SchemaDefinition",
			"type": "string",
			"default": "",
			"description": "The schema definition using the <code>DataFormat</code> setting for <code>SchemaName</code>.",
			"routing": {
				"send": {
					"property": "SchemaDefinition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Schema"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Schema"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CreateScript",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Script"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CreateScript",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Create Script",
					"value": "AWSGlue.CreateScript"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Script"
					]
				}
			}
		},
		{
			"displayName": "Dag Nodes",
			"name": "DagNodes",
			"type": "json",
			"default": "[\n  {\n    \"NodeType\": {},\n    \"Args\": {},\n    \"LineNumber\": {}\n  }\n]",
			"description": "A list of the nodes in the DAG.",
			"routing": {
				"send": {
					"property": "DagNodes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Script"
					]
				}
			}
		},
		{
			"displayName": "Dag Edges",
			"name": "DagEdges",
			"type": "json",
			"default": "[\n  {\n    \"Target\": {},\n    \"TargetParameter\": {}\n  }\n]",
			"description": "A list of the edges in the DAG.",
			"routing": {
				"send": {
					"property": "DagEdges",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Script"
					]
				}
			}
		},
		{
			"displayName": "Language",
			"name": "Language",
			"type": "options",
			"default": "PYTHON",
			"description": "The programming language of the resulting code from the DAG.",
			"options": [
				{
					"name": "PYTHON",
					"value": "PYTHON"
				},
				{
					"name": "SCALA",
					"value": "SCALA"
				}
			],
			"routing": {
				"send": {
					"property": "Language",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Script"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Script"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CreateSecurityConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Security Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CreateSecurityConfiguration",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Create Security Configuration",
					"value": "AWSGlue.CreateSecurityConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Security Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name for the new security configuration.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Security Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Encryption Configuration",
			"name": "EncryptionConfiguration",
			"type": "json",
			"default": "{\n  \"S3Encryption\": [\n    {\n      \"S3EncryptionMode\": {},\n      \"KmsKeyArn\": {}\n    }\n  ],\n  \"CloudWatchEncryption\": {},\n  \"JobBookmarksEncryption\": {}\n}",
			"description": "The encryption configuration for the new security configuration.",
			"routing": {
				"send": {
					"property": "EncryptionConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Security Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Security Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CreateSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Session"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CreateSession",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Create Session",
					"value": "AWSGlue.CreateSession"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Session"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The ID of the session request. ",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Session"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the session. ",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Session"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Role",
			"name": "Role",
			"type": "string",
			"default": "",
			"description": "The IAM Role ARN ",
			"routing": {
				"send": {
					"property": "Role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Session"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Command",
			"name": "Command",
			"type": "json",
			"default": "{\n  \"PythonVersion\": {}\n}",
			"description": "The <code>SessionCommand</code> that runs the job. ",
			"routing": {
				"send": {
					"property": "Command",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Session"
					]
				}
			}
		},
		{
			"displayName": "Timeout",
			"name": "Timeout",
			"type": "number",
			"default": 0,
			"description": " The number of minutes before session times out. Default for Spark ETL jobs is 48 hours (2880 minutes), the maximum session lifetime for this job type. Consult the documentation for other job types. ",
			"routing": {
				"send": {
					"property": "Timeout",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Session"
					]
				}
			}
		},
		{
			"displayName": "Idle Timeout",
			"name": "IdleTimeout",
			"type": "number",
			"default": 0,
			"description": " The number of minutes when idle before session times out. Default for Spark ETL jobs is value of Timeout. Consult the documentation for other job types. ",
			"routing": {
				"send": {
					"property": "IdleTimeout",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Session"
					]
				}
			}
		},
		{
			"displayName": "Default Arguments",
			"name": "DefaultArguments",
			"type": "json",
			"default": "{}",
			"description": "A map array of key-value pairs. Max is 75 pairs. ",
			"routing": {
				"send": {
					"property": "DefaultArguments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Session"
					]
				}
			}
		},
		{
			"displayName": "Connections",
			"name": "Connections",
			"type": "json",
			"default": "{\n  \"Connections\": [\n    null\n  ]\n}",
			"description": "The number of connections to use for the session. ",
			"routing": {
				"send": {
					"property": "Connections",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Session"
					]
				}
			}
		},
		{
			"displayName": "Max Capacity",
			"name": "MaxCapacity",
			"type": "number",
			"default": 0,
			"description": "The number of Glue data processing units (DPUs) that can be allocated when the job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB memory. ",
			"routing": {
				"send": {
					"property": "MaxCapacity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Session"
					]
				}
			}
		},
		{
			"displayName": "Number Of Workers",
			"name": "NumberOfWorkers",
			"type": "number",
			"default": 0,
			"description": "The number of workers of a defined <code>WorkerType</code> to use for the session. ",
			"routing": {
				"send": {
					"property": "NumberOfWorkers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Session"
					]
				}
			}
		},
		{
			"displayName": "Worker Type",
			"name": "WorkerType",
			"type": "options",
			"default": "Standard",
			"description": "<p>The type of predefined worker that is allocated to use for the session. Accepts a value of Standard, G.1X, G.2X, or G.025X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker maps to 1 DPU (4 vCPU, 16 GB of memory, 64 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker maps to 2 DPU (8 vCPU, 32 GB of memory, 128 GB disk), and provides 1 executor per worker. We recommend this worker type for memory-intensive jobs.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPU, 4 GB of memory, 64 GB disk), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> </ul>",
			"options": [
				{
					"name": "Standard",
					"value": "Standard"
				},
				{
					"name": "G 1 X",
					"value": "G.1X"
				},
				{
					"name": "G 2 X",
					"value": "G.2X"
				},
				{
					"name": "G 025 X",
					"value": "G.025X"
				}
			],
			"routing": {
				"send": {
					"property": "WorkerType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Session"
					]
				}
			}
		},
		{
			"displayName": "Security Configuration",
			"name": "SecurityConfiguration",
			"type": "string",
			"default": "",
			"description": "The name of the SecurityConfiguration structure to be used with the session ",
			"routing": {
				"send": {
					"property": "SecurityConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Session"
					]
				}
			}
		},
		{
			"displayName": "Glue Version",
			"name": "GlueVersion",
			"type": "string",
			"default": "",
			"description": "The Glue version determines the versions of Apache Spark and Python that Glue supports. The GlueVersion must be greater than 2.0. ",
			"routing": {
				"send": {
					"property": "GlueVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Session"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The map of key value pairs (tags) belonging to the session.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Session"
					]
				}
			}
		},
		{
			"displayName": "Request Origin",
			"name": "RequestOrigin",
			"type": "string",
			"default": "",
			"description": "The origin of the request. ",
			"routing": {
				"send": {
					"property": "RequestOrigin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Session"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Session"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CreateTable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Table"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CreateTable",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Create Table",
					"value": "AWSGlue.CreateTable"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Table"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog in which to create the <code>Table</code>. If none is supplied, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The catalog database in which to create the new table. For Hive compatibility, this name is entirely lowercase.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Input",
			"name": "TableInput",
			"type": "json",
			"default": "{\n  \"Description\": {},\n  \"Owner\": {},\n  \"LastAccessTime\": {},\n  \"LastAnalyzedTime\": {},\n  \"Retention\": {},\n  \"StorageDescriptor\": {},\n  \"PartitionKeys\": {},\n  \"ViewOriginalText\": {},\n  \"ViewExpandedText\": {},\n  \"TableType\": {},\n  \"Parameters\": {},\n  \"TargetTable\": {}\n}",
			"description": "The <code>TableInput</code> object that defines the metadata table to create in the catalog.",
			"routing": {
				"send": {
					"property": "TableInput",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Table"
					]
				}
			}
		},
		{
			"displayName": "Partition Indexes",
			"name": "PartitionIndexes",
			"type": "json",
			"default": "[\n  {\n    \"Keys\": [\n      null\n    ],\n    \"IndexName\": {}\n  }\n]",
			"description": "A list of partition indexes, <code>PartitionIndex</code> structures, to create in the table.",
			"routing": {
				"send": {
					"property": "PartitionIndexes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Table"
					]
				}
			}
		},
		{
			"displayName": "Transaction ID",
			"name": "TransactionId",
			"type": "string",
			"default": "",
			"description": "The ID of the transaction.",
			"routing": {
				"send": {
					"property": "TransactionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Table"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Table"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CreateTrigger",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Trigger"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CreateTrigger",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Create Trigger",
					"value": "AWSGlue.CreateTrigger"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Trigger"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the trigger.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Trigger"
					]
				}
			}
		},
		{
			"displayName": "Workflow Name",
			"name": "WorkflowName",
			"type": "string",
			"default": "",
			"description": "The name of the workflow associated with the trigger.",
			"routing": {
				"send": {
					"property": "WorkflowName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Trigger"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "Type",
			"type": "options",
			"default": "SCHEDULED",
			"description": "The type of the new trigger.",
			"options": [
				{
					"name": "SCHEDULED",
					"value": "SCHEDULED"
				},
				{
					"name": "CONDITIONAL",
					"value": "CONDITIONAL"
				},
				{
					"name": "ON DEMAND",
					"value": "ON_DEMAND"
				},
				{
					"name": "EVENT",
					"value": "EVENT"
				}
			],
			"routing": {
				"send": {
					"property": "Type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Trigger"
					]
				}
			}
		},
		{
			"displayName": "Schedule",
			"name": "Schedule",
			"type": "string",
			"default": "",
			"description": "<p>A <code>cron</code> expression used to specify the schedule (see <a href=\"https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html\">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.</p> <p>This field is required when the trigger type is SCHEDULED.</p>",
			"routing": {
				"send": {
					"property": "Schedule",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Trigger"
					]
				}
			}
		},
		{
			"displayName": "Predicate",
			"name": "Predicate",
			"type": "json",
			"default": "{\n  \"Conditions\": {}\n}",
			"description": "<p>A predicate to specify when the new trigger should fire.</p> <p>This field is required when the trigger type is <code>CONDITIONAL</code>.</p>",
			"routing": {
				"send": {
					"property": "Predicate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Trigger"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Actions",
			"name": "Actions",
			"type": "json",
			"default": "[\n  {\n    \"Arguments\": {},\n    \"Timeout\": {},\n    \"SecurityConfiguration\": {},\n    \"NotificationProperty\": {},\n    \"CrawlerName\": {}\n  }\n]",
			"description": "The actions initiated by this trigger when it fires.",
			"routing": {
				"send": {
					"property": "Actions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Trigger"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the new trigger.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Trigger"
					]
				}
			}
		},
		{
			"displayName": "Start On Creation",
			"name": "StartOnCreation",
			"type": "boolean",
			"default": true,
			"description": "Set to <code>true</code> to start <code>SCHEDULED</code> and <code>CONDITIONAL</code> triggers when created. True is not supported for <code>ON_DEMAND</code> triggers.",
			"routing": {
				"send": {
					"property": "StartOnCreation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Trigger"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags to use with this trigger. You may use tags to limit access to the trigger. For more information about tags in Glue, see <a href=\"https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html\">Amazon Web Services Tags in Glue</a> in the developer guide. ",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Trigger"
					]
				}
			}
		},
		{
			"displayName": "Event Batching Condition",
			"name": "EventBatchingCondition",
			"type": "json",
			"default": "{\n  \"BatchWindow\": {}\n}",
			"description": "Batch condition that must be met (specified number of events received or batch time window expired) before EventBridge event trigger fires.",
			"routing": {
				"send": {
					"property": "EventBatchingCondition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Trigger"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Trigger"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CreateUserDefinedFunction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Defined Function"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CreateUserDefinedFunction",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Create User Defined Function",
					"value": "AWSGlue.CreateUserDefinedFunction"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Defined Function"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog in which to create the function. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Defined Function"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the catalog database in which to create the function.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Defined Function"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Function Input",
			"name": "FunctionInput",
			"type": "json",
			"default": "{\n  \"ClassName\": {},\n  \"OwnerName\": {},\n  \"OwnerType\": {},\n  \"ResourceUris\": {}\n}",
			"description": "A <code>FunctionInput</code> object that defines the function to create in the Data Catalog.",
			"routing": {
				"send": {
					"property": "FunctionInput",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Defined Function"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Defined Function"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.CreateWorkflow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workflow"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.CreateWorkflow",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Create Workflow",
					"value": "AWSGlue.CreateWorkflow"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workflow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name to be assigned to the workflow. It should be unique within your account.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workflow"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the workflow.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workflow"
					]
				}
			}
		},
		{
			"displayName": "Default Run Properties",
			"name": "DefaultRunProperties",
			"type": "json",
			"default": "{}",
			"description": "A collection of properties to be used as part of each execution of the workflow.",
			"routing": {
				"send": {
					"property": "DefaultRunProperties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workflow"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags to be used with this workflow.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workflow"
					]
				}
			}
		},
		{
			"displayName": "Max Concurrent Runs",
			"name": "MaxConcurrentRuns",
			"type": "number",
			"default": 0,
			"description": "You can use this parameter to prevent unwanted multiple updates to data, to control costs, or in some cases, to prevent exceeding the maximum number of concurrent runs of any of the component jobs. If you leave this parameter blank, there is no limit to the number of concurrent workflow runs.",
			"routing": {
				"send": {
					"property": "MaxConcurrentRuns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workflow"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workflow"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteBlueprint",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Blueprint"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteBlueprint",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Blueprint",
					"value": "AWSGlue.DeleteBlueprint"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Blueprint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the blueprint to delete.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Blueprint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Blueprint"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteClassifier",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Classifier"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteClassifier",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Classifier",
					"value": "AWSGlue.DeleteClassifier"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Classifier"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "Name of the classifier to remove.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Classifier"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Classifier"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Column Statistics For Partition"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteColumnStatisticsForPartition",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Column Statistics For Partition",
					"value": "AWSGlue.DeleteColumnStatisticsForPartition"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Column Statistics For Partition"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Column Statistics For Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the catalog database where the partitions reside.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Column Statistics For Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the partitions' table.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Column Statistics For Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Partition Values",
			"name": "PartitionValues",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of partition values identifying the partition.",
			"routing": {
				"send": {
					"property": "PartitionValues",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Column Statistics For Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Column Name",
			"name": "ColumnName",
			"type": "string",
			"default": "",
			"description": "Name of the column.",
			"routing": {
				"send": {
					"property": "ColumnName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Column Statistics For Partition"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Column Statistics For Partition"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Column Statistics For Table"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteColumnStatisticsForTable",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Column Statistics For Table",
					"value": "AWSGlue.DeleteColumnStatisticsForTable"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Column Statistics For Table"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Column Statistics For Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the catalog database where the partitions reside.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Column Statistics For Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the partitions' table.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Column Statistics For Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Column Name",
			"name": "ColumnName",
			"type": "string",
			"default": "",
			"description": "The name of the column.",
			"routing": {
				"send": {
					"property": "ColumnName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Column Statistics For Table"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Column Statistics For Table"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteConnection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteConnection",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Connection",
					"value": "AWSGlue.DeleteConnection"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog in which the connection resides. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connection Name",
			"name": "ConnectionName",
			"type": "string",
			"default": "",
			"description": "The name of the connection to delete.",
			"routing": {
				"send": {
					"property": "ConnectionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteCrawler",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Crawler"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteCrawler",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Crawler",
					"value": "AWSGlue.DeleteCrawler"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Crawler"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the crawler to remove.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Crawler"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Crawler"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteCustomEntityType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Custom Entity Type"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteCustomEntityType",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Custom Entity Type",
					"value": "AWSGlue.DeleteCustomEntityType"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Custom Entity Type"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the custom pattern that you want to delete.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Custom Entity Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Custom Entity Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Data Quality Ruleset"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteDataQualityRuleset",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Data Quality Ruleset",
					"value": "AWSGlue.DeleteDataQualityRuleset"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Data Quality Ruleset"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A name for the data quality ruleset.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Data Quality Ruleset"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Data Quality Ruleset"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteDatabase",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Database"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteDatabase",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Database",
					"value": "AWSGlue.DeleteDatabase"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Database"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog in which the database resides. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Database"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the database to delete. For Hive compatibility, this must be all lowercase.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Database"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Database"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteDevEndpoint",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteDevEndpoint",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Dev Endpoint",
					"value": "AWSGlue.DeleteDevEndpoint"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Dev Endpoint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Endpoint Name",
			"name": "EndpointName",
			"type": "string",
			"default": "",
			"description": "The name of the <code>DevEndpoint</code>.",
			"routing": {
				"send": {
					"property": "EndpointName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteJob",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Job",
					"value": "AWSGlue.DeleteJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Name",
			"name": "JobName",
			"type": "string",
			"default": "",
			"description": "The name of the job definition to delete.",
			"routing": {
				"send": {
					"property": "JobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteMLTransform",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete ML Transform"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteMLTransform",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete ML Transform",
					"value": "AWSGlue.DeleteMLTransform"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete ML Transform"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Transform ID",
			"name": "TransformId",
			"type": "string",
			"default": "",
			"description": "The unique identifier of the transform to delete.",
			"routing": {
				"send": {
					"property": "TransformId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete ML Transform"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeletePartition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Partition"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeletePartition",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Partition",
					"value": "AWSGlue.DeletePartition"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Partition"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the partition to be deleted resides. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the catalog database in which the table in question resides.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the table that contains the partition to be deleted.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Partition Values",
			"name": "PartitionValues",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The values that define the partition.",
			"routing": {
				"send": {
					"property": "PartitionValues",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Partition"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Partition"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeletePartitionIndex",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Partition Index"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeletePartitionIndex",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Partition Index",
					"value": "AWSGlue.DeletePartitionIndex"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Partition Index"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The catalog ID where the table resides.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Partition Index"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "Specifies the name of a database from which you want to delete a partition index.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Partition Index"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "Specifies the name of a table from which you want to delete a partition index.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Partition Index"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Index Name",
			"name": "IndexName",
			"type": "string",
			"default": "",
			"description": "The name of the partition index to be deleted.",
			"routing": {
				"send": {
					"property": "IndexName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Partition Index"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Partition Index"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteRegistry",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Registry"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteRegistry",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Registry",
					"value": "AWSGlue.DeleteRegistry"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Registry"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Registry ID",
			"name": "RegistryId",
			"type": "json",
			"default": "{\n  \"RegistryArn\": {}\n}",
			"description": "This is a wrapper structure that may contain the registry name and Amazon Resource Name (ARN).",
			"routing": {
				"send": {
					"property": "RegistryId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Registry"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Registry"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteResourcePolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteResourcePolicy",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Resource Policy",
					"value": "AWSGlue.DeleteResourcePolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Policy Hash Condition",
			"name": "PolicyHashCondition",
			"type": "string",
			"default": "",
			"description": "The hash value returned when this policy was set.",
			"routing": {
				"send": {
					"property": "PolicyHashCondition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The ARN of the Glue resource for the resource policy to be deleted.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteSchema",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Schema"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteSchema",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Schema",
					"value": "AWSGlue.DeleteSchema"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Schema"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Schema ID",
			"name": "SchemaId",
			"type": "json",
			"default": "{\n  \"SchemaName\": {},\n  \"RegistryName\": {}\n}",
			"description": "This is a wrapper structure that may contain the schema name and Amazon Resource Name (ARN).",
			"routing": {
				"send": {
					"property": "SchemaId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Schema"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Schema"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteSchemaVersions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Schema Versions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteSchemaVersions",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Schema Versions",
					"value": "AWSGlue.DeleteSchemaVersions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Schema Versions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Schema ID",
			"name": "SchemaId",
			"type": "json",
			"default": "{\n  \"SchemaName\": {},\n  \"RegistryName\": {}\n}",
			"description": "This is a wrapper structure that may contain the schema name and Amazon Resource Name (ARN).",
			"routing": {
				"send": {
					"property": "SchemaId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Schema Versions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Versions",
			"name": "Versions",
			"type": "string",
			"default": "",
			"description": "<p>A version range may be supplied which may be of the format:</p> <ul> <li> <p>a single version number, 5</p> </li> <li> <p>a range, 5-8 : deletes versions 5, 6, 7, 8</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "Versions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Schema Versions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Schema Versions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Security Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteSecurityConfiguration",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Security Configuration",
					"value": "AWSGlue.DeleteSecurityConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Security Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the security configuration to delete.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Security Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Security Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Session"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteSession",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Session",
					"value": "AWSGlue.DeleteSession"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Session"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The ID of the session to be deleted.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Session"
					]
				}
			}
		},
		{
			"displayName": "Request Origin",
			"name": "RequestOrigin",
			"type": "string",
			"default": "",
			"description": "The name of the origin of the delete session request.",
			"routing": {
				"send": {
					"property": "RequestOrigin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Session"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Session"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteTable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Table"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteTable",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Table",
					"value": "AWSGlue.DeleteTable"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Table"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the table resides. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the catalog database in which the table resides. For Hive compatibility, this name is entirely lowercase.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the table to be deleted. For Hive compatibility, this name is entirely lowercase.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Table"
					]
				}
			}
		},
		{
			"displayName": "Transaction ID",
			"name": "TransactionId",
			"type": "string",
			"default": "",
			"description": "The transaction ID at which to delete the table contents.",
			"routing": {
				"send": {
					"property": "TransactionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Table"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Table"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteTableVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Table Version"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteTableVersion",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Table Version",
					"value": "AWSGlue.DeleteTableVersion"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Table Version"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Table Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Table Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the table. For Hive compatibility, this name is entirely lowercase.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Table Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Version ID",
			"name": "VersionId",
			"type": "string",
			"default": "",
			"description": "The ID of the table version to be deleted. A <code>VersionID</code> is a string representation of an integer. Each version is incremented by 1.",
			"routing": {
				"send": {
					"property": "VersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Table Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Table Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteTrigger",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Trigger"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteTrigger",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Trigger",
					"value": "AWSGlue.DeleteTrigger"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Trigger"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the trigger to delete.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Trigger"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Trigger"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Defined Function"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteUserDefinedFunction",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete User Defined Function",
					"value": "AWSGlue.DeleteUserDefinedFunction"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Defined Function"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the function to be deleted is located. If none is supplied, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Defined Function"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the catalog database where the function is located.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Defined Function"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Function Name",
			"name": "FunctionName",
			"type": "string",
			"default": "",
			"description": "The name of the function definition to be deleted.",
			"routing": {
				"send": {
					"property": "FunctionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Defined Function"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Defined Function"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.DeleteWorkflow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Workflow"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.DeleteWorkflow",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Delete Workflow",
					"value": "AWSGlue.DeleteWorkflow"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Workflow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "Name of the workflow to be deleted.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Workflow"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Workflow"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetBlueprint",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprint"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetBlueprint",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Blueprint",
					"value": "AWSGlue.GetBlueprint"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the blueprint.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprint"
					]
				}
			}
		},
		{
			"displayName": "Include Blueprint",
			"name": "IncludeBlueprint",
			"type": "boolean",
			"default": true,
			"description": "Specifies whether or not to include the blueprint in the response.",
			"routing": {
				"send": {
					"property": "IncludeBlueprint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprint"
					]
				}
			}
		},
		{
			"displayName": "Include Parameter Spec",
			"name": "IncludeParameterSpec",
			"type": "boolean",
			"default": true,
			"description": "Specifies whether or not to include the parameter specification.",
			"routing": {
				"send": {
					"property": "IncludeParameterSpec",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprint"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetBlueprintRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprint Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetBlueprintRun",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Blueprint Run",
					"value": "AWSGlue.GetBlueprintRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprint Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Blueprint Name",
			"name": "BlueprintName",
			"type": "string",
			"default": "",
			"description": "The name of the blueprint.",
			"routing": {
				"send": {
					"property": "BlueprintName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprint Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Run ID",
			"name": "RunId",
			"type": "string",
			"default": "",
			"description": "The run ID for the blueprint run you want to retrieve.",
			"routing": {
				"send": {
					"property": "RunId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprint Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprint Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetBlueprintRuns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprint Runs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprint Runs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprint Runs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetBlueprintRuns",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Blueprint Runs",
					"value": "AWSGlue.GetBlueprintRuns"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprint Runs"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Blueprint Name",
			"name": "BlueprintName",
			"type": "string",
			"default": "",
			"description": "The name of the blueprint.",
			"routing": {
				"send": {
					"property": "BlueprintName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprint Runs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation request.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprint Runs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum size of a list to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprint Runs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprint Runs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetCatalogImportStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Catalog Import Status"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetCatalogImportStatus",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Catalog Import Status",
					"value": "AWSGlue.GetCatalogImportStatus"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Catalog Import Status"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the catalog to migrate. Currently, this should be the Amazon Web Services account ID.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Catalog Import Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Catalog Import Status"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetClassifier",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Classifier"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetClassifier",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Classifier",
					"value": "AWSGlue.GetClassifier"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Classifier"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "Name of the classifier to retrieve.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Classifier"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Classifier"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetClassifiers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Classifiers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Classifiers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Classifiers"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetClassifiers",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Classifiers",
					"value": "AWSGlue.GetClassifiers"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Classifiers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The size of the list to return (optional).",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Classifiers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "An optional continuation token.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Classifiers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Classifiers"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Column Statistics For Partition"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetColumnStatisticsForPartition",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Column Statistics For Partition",
					"value": "AWSGlue.GetColumnStatisticsForPartition"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Column Statistics For Partition"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Column Statistics For Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the catalog database where the partitions reside.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Column Statistics For Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the partitions' table.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Column Statistics For Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Partition Values",
			"name": "PartitionValues",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of partition values identifying the partition.",
			"routing": {
				"send": {
					"property": "PartitionValues",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Column Statistics For Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Column Names",
			"name": "ColumnNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of the column names.",
			"routing": {
				"send": {
					"property": "ColumnNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Column Statistics For Partition"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Column Statistics For Partition"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Column Statistics For Table"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetColumnStatisticsForTable",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Column Statistics For Table",
					"value": "AWSGlue.GetColumnStatisticsForTable"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Column Statistics For Table"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Column Statistics For Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the catalog database where the partitions reside.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Column Statistics For Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the partitions' table.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Column Statistics For Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Column Names",
			"name": "ColumnNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of the column names.",
			"routing": {
				"send": {
					"property": "ColumnNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Column Statistics For Table"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Column Statistics For Table"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetConnection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Connection"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetConnection",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Connection",
					"value": "AWSGlue.GetConnection"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Connection"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog in which the connection resides. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Connection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the connection definition to retrieve.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Connection"
					]
				}
			}
		},
		{
			"displayName": "Hide Password",
			"name": "HidePassword",
			"type": "boolean",
			"default": true,
			"description": "Allows you to retrieve the connection metadata without returning the password. For instance, the Glue console uses this flag to retrieve the connection, and does not display the password. Set this parameter when the caller might not have permission to use the KMS key to decrypt the password, but it does have permission to access the rest of the connection properties.",
			"routing": {
				"send": {
					"property": "HidePassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Connection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Connection"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetConnections",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Connections"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Connections"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Connections"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetConnections",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Connections",
					"value": "AWSGlue.GetConnections"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Connections"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog in which the connections reside. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Connections"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "Filter",
			"type": "json",
			"default": "{\n  \"MatchCriteria\": [\n    null\n  ],\n  \"ConnectionType\": {}\n}",
			"description": "A filter that controls which connections are returned.",
			"routing": {
				"send": {
					"property": "Filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Connections"
					]
				}
			}
		},
		{
			"displayName": "Hide Password",
			"name": "HidePassword",
			"type": "boolean",
			"default": true,
			"description": "Allows you to retrieve the connection metadata without returning the password. For instance, the Glue console uses this flag to retrieve the connection, and does not display the password. Set this parameter when the caller might not have permission to use the KMS key to decrypt the password, but it does have permission to access the rest of the connection properties.",
			"routing": {
				"send": {
					"property": "HidePassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Connections"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Connections"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of connections to return in one response.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Connections"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Connections"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetCrawler",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Crawler"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetCrawler",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Crawler",
					"value": "AWSGlue.GetCrawler"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Crawler"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the crawler to retrieve metadata for.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Crawler"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Crawler"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetCrawlerMetrics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Crawler Metrics"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Crawler Metrics"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Crawler Metrics"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetCrawlerMetrics",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Crawler Metrics",
					"value": "AWSGlue.GetCrawlerMetrics"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Crawler Metrics"
					]
				}
			}
		},
		{
			"displayName": "Crawler Name List",
			"name": "CrawlerNameList",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of the names of crawlers about which to retrieve metrics.",
			"routing": {
				"send": {
					"property": "CrawlerNameList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Crawler Metrics"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum size of a list to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Crawler Metrics"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Crawler Metrics"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Crawler Metrics"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetCrawlers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Crawlers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Crawlers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Crawlers"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetCrawlers",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Crawlers",
					"value": "AWSGlue.GetCrawlers"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Crawlers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The number of crawlers to return on each call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Crawlers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation request.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Crawlers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Crawlers"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetCustomEntityType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Custom Entity Type"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetCustomEntityType",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Custom Entity Type",
					"value": "AWSGlue.GetCustomEntityType"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Custom Entity Type"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the custom pattern that you want to retrieve.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Custom Entity Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Custom Entity Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Catalog Encryption Settings"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetDataCatalogEncryptionSettings",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Data Catalog Encryption Settings",
					"value": "AWSGlue.GetDataCatalogEncryptionSettings"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Catalog Encryption Settings"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog to retrieve the security configuration for. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Catalog Encryption Settings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Catalog Encryption Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetDataQualityResult",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Quality Result"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetDataQualityResult",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Data Quality Result",
					"value": "AWSGlue.GetDataQualityResult"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Quality Result"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Result ID",
			"name": "ResultId",
			"type": "string",
			"default": "",
			"description": "A unique result ID for the data quality result.",
			"routing": {
				"send": {
					"property": "ResultId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Quality Result"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Quality Result"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Quality Rule Recommendation Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetDataQualityRuleRecommendationRun",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Data Quality Rule Recommendation Run",
					"value": "AWSGlue.GetDataQualityRuleRecommendationRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Quality Rule Recommendation Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Run ID",
			"name": "RunId",
			"type": "string",
			"default": "",
			"description": "The unique run identifier associated with this run.",
			"routing": {
				"send": {
					"property": "RunId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Quality Rule Recommendation Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Quality Rule Recommendation Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetDataQualityRuleset",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Quality Ruleset"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetDataQualityRuleset",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Data Quality Ruleset",
					"value": "AWSGlue.GetDataQualityRuleset"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Quality Ruleset"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the ruleset.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Quality Ruleset"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Quality Ruleset"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Quality Ruleset Evaluation Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetDataQualityRulesetEvaluationRun",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Data Quality Ruleset Evaluation Run",
					"value": "AWSGlue.GetDataQualityRulesetEvaluationRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Quality Ruleset Evaluation Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Run ID",
			"name": "RunId",
			"type": "string",
			"default": "",
			"description": "The unique run identifier associated with this run.",
			"routing": {
				"send": {
					"property": "RunId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Quality Ruleset Evaluation Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Quality Ruleset Evaluation Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetDatabase",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Database"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetDatabase",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Database",
					"value": "AWSGlue.GetDatabase"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Database"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog in which the database resides. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Database"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the database to retrieve. For Hive compatibility, this should be all lowercase.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Database"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Database"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetDatabases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Databases"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Databases"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Databases"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetDatabases",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Databases",
					"value": "AWSGlue.GetDatabases"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Databases"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog from which to retrieve <code>Databases</code>. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Databases"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Databases"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of databases to return in one response.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Databases"
					]
				}
			}
		},
		{
			"displayName": "Resource Share Type",
			"name": "ResourceShareType",
			"type": "options",
			"default": "FOREIGN",
			"description": "<p>Allows you to specify that you want to list the databases shared with your account. The allowable values are <code>FEDERATED</code>, <code>FOREIGN</code> or <code>ALL</code>. </p> <ul> <li> <p>If set to <code>FEDERATED</code>, will list the federated databases (referencing an external entity) shared with your account.</p> </li> <li> <p>If set to <code>FOREIGN</code>, will list the databases shared with your account. </p> </li> <li> <p>If set to <code>ALL</code>, will list the databases shared with your account, as well as the databases in yor local account. </p> </li> </ul>",
			"options": [
				{
					"name": "FOREIGN",
					"value": "FOREIGN"
				},
				{
					"name": "ALL",
					"value": "ALL"
				},
				{
					"name": "FEDERATED",
					"value": "FEDERATED"
				}
			],
			"routing": {
				"send": {
					"property": "ResourceShareType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Databases"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Databases"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetDataflowGraph",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Dataflow Graph"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetDataflowGraph",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Dataflow Graph",
					"value": "AWSGlue.GetDataflowGraph"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Dataflow Graph"
					]
				}
			}
		},
		{
			"displayName": "Python Script",
			"name": "PythonScript",
			"type": "string",
			"default": "",
			"description": "The Python script to transform.",
			"routing": {
				"send": {
					"property": "PythonScript",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Dataflow Graph"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Dataflow Graph"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetDevEndpoint",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetDevEndpoint",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Dev Endpoint",
					"value": "AWSGlue.GetDevEndpoint"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Dev Endpoint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Endpoint Name",
			"name": "EndpointName",
			"type": "string",
			"default": "",
			"description": "Name of the <code>DevEndpoint</code> to retrieve information for.",
			"routing": {
				"send": {
					"property": "EndpointName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetDevEndpoints",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Dev Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Dev Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Dev Endpoints"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetDevEndpoints",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Dev Endpoints",
					"value": "AWSGlue.GetDevEndpoints"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Dev Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum size of information to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Dev Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Dev Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Dev Endpoints"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetJob",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Job",
					"value": "AWSGlue.GetJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Name",
			"name": "JobName",
			"type": "string",
			"default": "",
			"description": "The name of the job definition to retrieve.",
			"routing": {
				"send": {
					"property": "JobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetJobBookmark",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Bookmark"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetJobBookmark",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Job Bookmark",
					"value": "AWSGlue.GetJobBookmark"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Bookmark"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Name",
			"name": "JobName",
			"type": "string",
			"default": "",
			"description": "The name of the job in question.",
			"routing": {
				"send": {
					"property": "JobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Bookmark"
					]
				}
			}
		},
		{
			"displayName": "Run ID",
			"name": "RunId",
			"type": "string",
			"default": "",
			"description": "The unique run identifier associated with this job run.",
			"routing": {
				"send": {
					"property": "RunId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Bookmark"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Bookmark"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetJobRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetJobRun",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Job Run",
					"value": "AWSGlue.GetJobRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Name",
			"name": "JobName",
			"type": "string",
			"default": "",
			"description": "Name of the job definition being run.",
			"routing": {
				"send": {
					"property": "JobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Run ID",
			"name": "RunId",
			"type": "string",
			"default": "",
			"description": "The ID of the job run.",
			"routing": {
				"send": {
					"property": "RunId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Run"
					]
				}
			}
		},
		{
			"displayName": "Predecessors Included",
			"name": "PredecessorsIncluded",
			"type": "boolean",
			"default": true,
			"description": "True if a list of predecessor runs should be returned.",
			"routing": {
				"send": {
					"property": "PredecessorsIncluded",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetJobRuns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Runs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Runs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Runs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetJobRuns",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Job Runs",
					"value": "AWSGlue.GetJobRuns"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Runs"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Name",
			"name": "JobName",
			"type": "string",
			"default": "",
			"description": "The name of the job definition for which to retrieve all job runs.",
			"routing": {
				"send": {
					"property": "JobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Runs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Runs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum size of the response.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Runs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Runs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Jobs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetJobs",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Jobs",
					"value": "AWSGlue.GetJobs"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum size of the response.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetMLTaskRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Task Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetMLTaskRun",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get ML Task Run",
					"value": "AWSGlue.GetMLTaskRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Task Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Transform ID",
			"name": "TransformId",
			"type": "string",
			"default": "",
			"description": "The unique identifier of the machine learning transform.",
			"routing": {
				"send": {
					"property": "TransformId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Task Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Task Run ID",
			"name": "TaskRunId",
			"type": "string",
			"default": "",
			"description": "The unique identifier of the task run.",
			"routing": {
				"send": {
					"property": "TaskRunId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Task Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Task Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetMLTaskRuns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Task Runs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Task Runs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Task Runs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetMLTaskRuns",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get ML Task Runs",
					"value": "AWSGlue.GetMLTaskRuns"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Task Runs"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Transform ID",
			"name": "TransformId",
			"type": "string",
			"default": "",
			"description": "The unique identifier of the machine learning transform.",
			"routing": {
				"send": {
					"property": "TransformId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Task Runs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token for pagination of the results. The default is empty.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Task Runs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. ",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Task Runs"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "Filter",
			"type": "json",
			"default": "{\n  \"Status\": {},\n  \"StartedBefore\": {},\n  \"StartedAfter\": {}\n}",
			"description": "The filter criteria, in the <code>TaskRunFilterCriteria</code> structure, for the task run.",
			"routing": {
				"send": {
					"property": "Filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Task Runs"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "Sort",
			"type": "json",
			"default": "{\n  \"SortDirection\": {}\n}",
			"description": "The sorting criteria, in the <code>TaskRunSortCriteria</code> structure, for the task run.",
			"routing": {
				"send": {
					"property": "Sort",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Task Runs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Task Runs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetMLTransform",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Transform"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetMLTransform",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get ML Transform",
					"value": "AWSGlue.GetMLTransform"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Transform"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Transform ID",
			"name": "TransformId",
			"type": "string",
			"default": "",
			"description": "The unique identifier of the transform, generated at the time that the transform was created.",
			"routing": {
				"send": {
					"property": "TransformId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Transform"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetMLTransforms",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Transforms"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Transforms"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Transforms"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetMLTransforms",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get ML Transforms",
					"value": "AWSGlue.GetMLTransforms"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Transforms"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A paginated token to offset the results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Transforms"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Transforms"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "Filter",
			"type": "json",
			"default": "{\n  \"TransformType\": {},\n  \"Status\": {},\n  \"GlueVersion\": {},\n  \"CreatedBefore\": {},\n  \"CreatedAfter\": {},\n  \"LastModifiedBefore\": {},\n  \"LastModifiedAfter\": {},\n  \"Schema\": {}\n}",
			"description": "The filter transformation criteria.",
			"routing": {
				"send": {
					"property": "Filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Transforms"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "Sort",
			"type": "json",
			"default": "{\n  \"SortDirection\": {}\n}",
			"description": "The sorting criteria.",
			"routing": {
				"send": {
					"property": "Sort",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Transforms"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get ML Transforms"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetMapping",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mapping"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetMapping",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Mapping",
					"value": "AWSGlue.GetMapping"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mapping"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "Source",
			"type": "json",
			"default": "{\n  \"TableName\": {}\n}",
			"description": "Specifies the source table.",
			"routing": {
				"send": {
					"property": "Source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mapping"
					]
				}
			}
		},
		{
			"displayName": "Sinks",
			"name": "Sinks",
			"type": "json",
			"default": "[\n  {\n    \"TableName\": {}\n  }\n]",
			"description": "A list of target tables.",
			"routing": {
				"send": {
					"property": "Sinks",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mapping"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "Location",
			"type": "json",
			"default": "{\n  \"Jdbc\": [\n    {\n      \"Name\": {},\n      \"Value\": {},\n      \"Param\": {}\n    }\n  ],\n  \"S3\": {},\n  \"DynamoDB\": {}\n}",
			"description": "Parameters for the mapping.",
			"routing": {
				"send": {
					"property": "Location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mapping"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mapping"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetPartition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partition"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetPartition",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Partition",
					"value": "AWSGlue.GetPartition"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partition"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the partition in question resides. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the catalog database where the partition resides.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the partition's table.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Partition Values",
			"name": "PartitionValues",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The values that define the partition.",
			"routing": {
				"send": {
					"property": "PartitionValues",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partition"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partition"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetPartitionIndexes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partition Indexes"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partition Indexes"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetPartitionIndexes",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Partition Indexes",
					"value": "AWSGlue.GetPartitionIndexes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partition Indexes"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The catalog ID where the table resides.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partition Indexes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "Specifies the name of a database from which you want to retrieve partition indexes.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partition Indexes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "Specifies the name of a table for which you want to retrieve the partition indexes.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partition Indexes"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, included if this is a continuation call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partition Indexes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partition Indexes"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetPartitions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partitions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partitions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partitions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetPartitions",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Partitions",
					"value": "AWSGlue.GetPartitions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partitions"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the partitions in question reside. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partitions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the catalog database where the partitions reside.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partitions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the partitions' table.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partitions"
					]
				}
			}
		},
		{
			"displayName": "Expression",
			"name": "Expression",
			"type": "string",
			"default": "",
			"description": "<p>An expression that filters the partitions to be returned.</p> <p>The expression uses SQL syntax similar to the SQL <code>WHERE</code> filter clause. The SQL statement parser <a href=\"http://jsqlparser.sourceforge.net/home.php\">JSQLParser</a> parses the expression. </p> <p> <i>Operators</i>: The following are the operators that you can use in the <code>Expression</code> API call:</p> <dl> <dt>=</dt> <dd> <p>Checks whether the values of the two operands are equal; if yes, then the condition becomes true.</p> <p>Example: Assume 'variable a' holds 10 and 'variable b' holds 20. </p> <p>(a = b) is not true.</p> </dd> <dt>&lt; &gt;</dt> <dd> <p>Checks whether the values of two operands are equal; if the values are not equal, then the condition becomes true.</p> <p>Example: (a &lt; &gt; b) is true.</p> </dd> <dt>&gt;</dt> <dd> <p>Checks whether the value of the left operand is greater than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt; b) is not true.</p> </dd> <dt>&lt;</dt> <dd> <p>Checks whether the value of the left operand is less than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt; b) is true.</p> </dd> <dt>&gt;=</dt> <dd> <p>Checks whether the value of the left operand is greater than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt;= b) is not true.</p> </dd> <dt>&lt;=</dt> <dd> <p>Checks whether the value of the left operand is less than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt;= b) is true.</p> </dd> <dt>AND, OR, IN, BETWEEN, LIKE, NOT, IS NULL</dt> <dd> <p>Logical operators.</p> </dd> </dl> <p> <i>Supported Partition Key Types</i>: The following are the supported partition keys.</p> <ul> <li> <p> <code>string</code> </p> </li> <li> <p> <code>date</code> </p> </li> <li> <p> <code>timestamp</code> </p> </li> <li> <p> <code>int</code> </p> </li> <li> <p> <code>bigint</code> </p> </li> <li> <p> <code>long</code> </p> </li> <li> <p> <code>tinyint</code> </p> </li> <li> <p> <code>smallint</code> </p> </li> <li> <p> <code>decimal</code> </p> </li> </ul> <p>If an type is encountered that is not valid, an exception is thrown. </p> <p>The following list shows the valid operators on each type. When you define a crawler, the <code>partitionKey</code> type is created as a <code>STRING</code>, to be compatible with the catalog partitions. </p> <p> <i>Sample API Call</i>: </p>",
			"routing": {
				"send": {
					"property": "Expression",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partitions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is not the first call to retrieve these partitions.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partitions"
					]
				}
			}
		},
		{
			"displayName": "Segment",
			"name": "Segment",
			"type": "json",
			"default": "{\n  \"TotalSegments\": {}\n}",
			"description": "The segment of the table's partitions to scan in this request.",
			"routing": {
				"send": {
					"property": "Segment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partitions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of partitions to return in a single response.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partitions"
					]
				}
			}
		},
		{
			"displayName": "Exclude Column Schema",
			"name": "ExcludeColumnSchema",
			"type": "boolean",
			"default": true,
			"description": "When true, specifies not returning the partition column schema. Useful when you are interested only in other partition attributes such as partition values or location. This approach avoids the problem of a large response by not returning duplicate data.",
			"routing": {
				"send": {
					"property": "ExcludeColumnSchema",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partitions"
					]
				}
			}
		},
		{
			"displayName": "Transaction ID",
			"name": "TransactionId",
			"type": "string",
			"default": "",
			"description": "The transaction ID at which to read the partition contents.",
			"routing": {
				"send": {
					"property": "TransactionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partitions"
					]
				}
			}
		},
		{
			"displayName": "Query As Of Time",
			"name": "QueryAsOfTime",
			"type": "string",
			"default": "",
			"description": "The time as of when to read the partition contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.",
			"routing": {
				"send": {
					"property": "QueryAsOfTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partitions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Partitions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetPlan",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Plan"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetPlan",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Plan",
					"value": "AWSGlue.GetPlan"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Mapping",
			"name": "Mapping",
			"type": "json",
			"default": "[\n  {\n    \"SourcePath\": {},\n    \"SourceType\": {},\n    \"TargetTable\": {},\n    \"TargetPath\": {},\n    \"TargetType\": {}\n  }\n]",
			"description": "The list of mappings from a source table to target tables.",
			"routing": {
				"send": {
					"property": "Mapping",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "Source",
			"type": "json",
			"default": "{\n  \"TableName\": {}\n}",
			"description": "The source table.",
			"routing": {
				"send": {
					"property": "Source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Plan"
					]
				}
			}
		},
		{
			"displayName": "Sinks",
			"name": "Sinks",
			"type": "json",
			"default": "[\n  {\n    \"TableName\": {}\n  }\n]",
			"description": "The target tables.",
			"routing": {
				"send": {
					"property": "Sinks",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Plan"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "Location",
			"type": "json",
			"default": "{\n  \"Jdbc\": [\n    {\n      \"Name\": {},\n      \"Value\": {},\n      \"Param\": {}\n    }\n  ],\n  \"S3\": {},\n  \"DynamoDB\": {}\n}",
			"description": "The parameters for the mapping.",
			"routing": {
				"send": {
					"property": "Location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Plan"
					]
				}
			}
		},
		{
			"displayName": "Language",
			"name": "Language",
			"type": "options",
			"default": "PYTHON",
			"description": "The programming language of the code to perform the mapping.",
			"options": [
				{
					"name": "PYTHON",
					"value": "PYTHON"
				},
				{
					"name": "SCALA",
					"value": "SCALA"
				}
			],
			"routing": {
				"send": {
					"property": "Language",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Plan"
					]
				}
			}
		},
		{
			"displayName": "Additional Plan Options Map",
			"name": "AdditionalPlanOptionsMap",
			"type": "json",
			"default": "{}",
			"description": "<p>A map to hold additional optional key-value parameters.</p> <p>Currently, these key-value pairs are supported:</p> <ul> <li> <p> <code>inferSchema</code>  —  Specifies whether to set <code>inferSchema</code> to true or false for the default script generated by an Glue job. For example, to set <code>inferSchema</code> to true, pass the following key value pair:</p> <p> <code>--additional-plan-options-map '{\"inferSchema\":\"true\"}'</code> </p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AdditionalPlanOptionsMap",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Plan"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Plan"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetRegistry",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Registry"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetRegistry",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Registry",
					"value": "AWSGlue.GetRegistry"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Registry"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Registry ID",
			"name": "RegistryId",
			"type": "json",
			"default": "{\n  \"RegistryArn\": {}\n}",
			"description": "This is a wrapper structure that may contain the registry name and Amazon Resource Name (ARN).",
			"routing": {
				"send": {
					"property": "RegistryId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Registry"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Registry"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetResourcePolicies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource Policies"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource Policies"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource Policies"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetResourcePolicies",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Resource Policies",
					"value": "AWSGlue.GetResourcePolicies"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource Policies"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation request.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource Policies"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum size of a list to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource Policies"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource Policies"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetResourcePolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetResourcePolicy",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Resource Policy",
					"value": "AWSGlue.GetResourcePolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The ARN of the Glue resource for which to retrieve the resource policy. If not supplied, the Data Catalog resource policy is returned. Use <code>GetResourcePolicies</code> to view all existing resource policies. For more information see <a href=\"https://docs.aws.amazon.com/glue/latest/dg/glue-specifying-resource-arns.html\">Specifying Glue Resource ARNs</a>. ",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetSchema",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetSchema",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Schema",
					"value": "AWSGlue.GetSchema"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Schema ID",
			"name": "SchemaId",
			"type": "json",
			"default": "{\n  \"SchemaName\": {},\n  \"RegistryName\": {}\n}",
			"description": "<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "SchemaId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetSchemaByDefinition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema By Definition"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetSchemaByDefinition",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Schema By Definition",
					"value": "AWSGlue.GetSchemaByDefinition"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema By Definition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Schema ID",
			"name": "SchemaId",
			"type": "json",
			"default": "{\n  \"SchemaName\": {},\n  \"RegistryName\": {}\n}",
			"description": "<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "SchemaId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema By Definition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Schema Definition",
			"name": "SchemaDefinition",
			"type": "string",
			"default": "",
			"description": "The definition of the schema for which schema details are required.",
			"routing": {
				"send": {
					"property": "SchemaDefinition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema By Definition"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema By Definition"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetSchemaVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema Version"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetSchemaVersion",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Schema Version",
					"value": "AWSGlue.GetSchemaVersion"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema Version"
					]
				}
			}
		},
		{
			"displayName": "Schema ID",
			"name": "SchemaId",
			"type": "json",
			"default": "{\n  \"SchemaName\": {},\n  \"RegistryName\": {}\n}",
			"description": "<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "SchemaId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema Version"
					]
				}
			}
		},
		{
			"displayName": "Schema Version ID",
			"name": "SchemaVersionId",
			"type": "string",
			"default": "",
			"description": "The <code>SchemaVersionId</code> of the schema version. This field is required for fetching by schema ID. Either this or the <code>SchemaId</code> wrapper has to be provided.",
			"routing": {
				"send": {
					"property": "SchemaVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema Version"
					]
				}
			}
		},
		{
			"displayName": "Schema Version Number",
			"name": "SchemaVersionNumber",
			"type": "json",
			"default": "{\n  \"VersionNumber\": {}\n}",
			"description": "The version number of the schema.",
			"routing": {
				"send": {
					"property": "SchemaVersionNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema Versions Diff"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetSchemaVersionsDiff",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Schema Versions Diff",
					"value": "AWSGlue.GetSchemaVersionsDiff"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema Versions Diff"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Schema ID",
			"name": "SchemaId",
			"type": "json",
			"default": "{\n  \"SchemaName\": {},\n  \"RegistryName\": {}\n}",
			"description": "<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "SchemaId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema Versions Diff"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "First Schema Version Number",
			"name": "FirstSchemaVersionNumber",
			"type": "json",
			"default": "{\n  \"VersionNumber\": {}\n}",
			"description": "The first of the two schema versions to be compared.",
			"routing": {
				"send": {
					"property": "FirstSchemaVersionNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema Versions Diff"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Second Schema Version Number",
			"name": "SecondSchemaVersionNumber",
			"type": "json",
			"default": "{\n  \"VersionNumber\": {}\n}",
			"description": "The second of the two schema versions to be compared.",
			"routing": {
				"send": {
					"property": "SecondSchemaVersionNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema Versions Diff"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Schema Diff Type",
			"name": "SchemaDiffType",
			"type": "options",
			"default": "SYNTAX_DIFF",
			"description": "Refers to <code>SYNTAX_DIFF</code>, which is the currently supported diff type.",
			"options": [
				{
					"name": "SYNTAX DIFF",
					"value": "SYNTAX_DIFF"
				}
			],
			"routing": {
				"send": {
					"property": "SchemaDiffType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema Versions Diff"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Schema Versions Diff"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetSecurityConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Security Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetSecurityConfiguration",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Security Configuration",
					"value": "AWSGlue.GetSecurityConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Security Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the security configuration to retrieve.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Security Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Security Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetSecurityConfigurations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Security Configurations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Security Configurations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Security Configurations"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetSecurityConfigurations",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Security Configurations",
					"value": "AWSGlue.GetSecurityConfigurations"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Security Configurations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Security Configurations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Security Configurations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Security Configurations"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Session"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetSession",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Session",
					"value": "AWSGlue.GetSession"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Session"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The ID of the session. ",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Session"
					]
				}
			}
		},
		{
			"displayName": "Request Origin",
			"name": "RequestOrigin",
			"type": "string",
			"default": "",
			"description": "The origin of the request. ",
			"routing": {
				"send": {
					"property": "RequestOrigin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Session"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Session"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetStatement",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Statement"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetStatement",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Statement",
					"value": "AWSGlue.GetStatement"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Statement"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Session ID",
			"name": "SessionId",
			"type": "string",
			"default": "",
			"description": "The Session ID of the statement.",
			"routing": {
				"send": {
					"property": "SessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Statement"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "number",
			"default": 0,
			"description": "The Id of the statement.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Statement"
					]
				}
			}
		},
		{
			"displayName": "Request Origin",
			"name": "RequestOrigin",
			"type": "string",
			"default": "",
			"description": "The origin of the request.",
			"routing": {
				"send": {
					"property": "RequestOrigin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Statement"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Statement"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetTable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetTable",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Table",
					"value": "AWSGlue.GetTable"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the table resides. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the table for which to retrieve the definition. For Hive compatibility, this name is entirely lowercase.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table"
					]
				}
			}
		},
		{
			"displayName": "Transaction ID",
			"name": "TransactionId",
			"type": "string",
			"default": "",
			"description": "The transaction ID at which to read the table contents. ",
			"routing": {
				"send": {
					"property": "TransactionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table"
					]
				}
			}
		},
		{
			"displayName": "Query As Of Time",
			"name": "QueryAsOfTime",
			"type": "string",
			"default": "",
			"description": "The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.",
			"routing": {
				"send": {
					"property": "QueryAsOfTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetTableVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Version"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetTableVersion",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Table Version",
					"value": "AWSGlue.GetTableVersion"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Version"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the table. For Hive compatibility, this name is entirely lowercase.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Version"
					]
				}
			}
		},
		{
			"displayName": "Version ID",
			"name": "VersionId",
			"type": "string",
			"default": "",
			"description": "The ID value of the table version to be retrieved. A <code>VersionID</code> is a string representation of an integer. Each version is incremented by 1. ",
			"routing": {
				"send": {
					"property": "VersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetTableVersions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Versions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Versions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Versions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetTableVersions",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Table Versions",
					"value": "AWSGlue.GetTableVersions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Versions"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Versions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Versions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the table. For Hive compatibility, this name is entirely lowercase.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Versions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is not the first call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Versions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of table versions to return in one response.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Versions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Versions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetTables",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Tables"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Tables"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Tables"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetTables",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Tables",
					"value": "AWSGlue.GetTables"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Tables"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Tables"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The database in the catalog whose tables to list. For Hive compatibility, this name is entirely lowercase.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Tables"
					]
				}
			}
		},
		{
			"displayName": "Expression",
			"name": "Expression",
			"type": "string",
			"default": "",
			"description": "A regular expression pattern. If present, only those tables whose names match the pattern are returned.",
			"routing": {
				"send": {
					"property": "Expression",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Tables"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, included if this is a continuation call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Tables"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of tables to return in a single response.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Tables"
					]
				}
			}
		},
		{
			"displayName": "Transaction ID",
			"name": "TransactionId",
			"type": "string",
			"default": "",
			"description": "The transaction ID at which to read the table contents.",
			"routing": {
				"send": {
					"property": "TransactionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Tables"
					]
				}
			}
		},
		{
			"displayName": "Query As Of Time",
			"name": "QueryAsOfTime",
			"type": "string",
			"default": "",
			"description": "The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.",
			"routing": {
				"send": {
					"property": "QueryAsOfTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Tables"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Tables"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetTags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Tags"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetTags",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Tags",
					"value": "AWSGlue.GetTags"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Tags"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource for which to retrieve tags.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Tags"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Tags"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetTrigger",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Trigger"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetTrigger",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Trigger",
					"value": "AWSGlue.GetTrigger"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Trigger"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the trigger to retrieve.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Trigger"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Trigger"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetTriggers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Triggers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Triggers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Triggers"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetTriggers",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Triggers",
					"value": "AWSGlue.GetTriggers"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Triggers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Triggers"
					]
				}
			}
		},
		{
			"displayName": "Dependent Job Name",
			"name": "DependentJobName",
			"type": "string",
			"default": "",
			"description": "The name of the job to retrieve triggers for. The trigger that can start this job is returned, and if there is no such trigger, all triggers are returned.",
			"routing": {
				"send": {
					"property": "DependentJobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Triggers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum size of the response.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Triggers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Triggers"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partition Metadata"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetUnfilteredPartitionMetadata",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Unfiltered Partition Metadata",
					"value": "AWSGlue.GetUnfilteredPartitionMetadata"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partition Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The catalog ID where the partition resides.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partition Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "(Required) Specifies the name of a database that contains the partition.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partition Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "(Required) Specifies the name of a table that contains the partition.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partition Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Partition Values",
			"name": "PartitionValues",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "(Required) A list of partition key values.",
			"routing": {
				"send": {
					"property": "PartitionValues",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partition Metadata"
					]
				}
			}
		},
		{
			"displayName": "Audit Context",
			"name": "AuditContext",
			"type": "json",
			"default": "{\n  \"RequestedColumns\": {},\n  \"AllColumnsRequested\": {}\n}",
			"description": "A structure containing Lake Formation audit context information.",
			"routing": {
				"send": {
					"property": "AuditContext",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partition Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Supported Permission Types",
			"name": "SupportedPermissionTypes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "(Required) A list of supported permission types. ",
			"routing": {
				"send": {
					"property": "SupportedPermissionTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partition Metadata"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partition Metadata"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partitions Metadata"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partitions Metadata"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partitions Metadata"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetUnfilteredPartitionsMetadata",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Unfiltered Partitions Metadata",
					"value": "AWSGlue.GetUnfilteredPartitionsMetadata"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partitions Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the partitions in question reside. If none is provided, the AWS account ID is used by default. ",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partitions Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the catalog database where the partitions reside.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partitions Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the table that contains the partition.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partitions Metadata"
					]
				}
			}
		},
		{
			"displayName": "Expression",
			"name": "Expression",
			"type": "string",
			"default": "",
			"description": "<p>An expression that filters the partitions to be returned.</p> <p>The expression uses SQL syntax similar to the SQL <code>WHERE</code> filter clause. The SQL statement parser <a href=\"http://jsqlparser.sourceforge.net/home.php\">JSQLParser</a> parses the expression. </p> <p> <i>Operators</i>: The following are the operators that you can use in the <code>Expression</code> API call:</p> <dl> <dt>=</dt> <dd> <p>Checks whether the values of the two operands are equal; if yes, then the condition becomes true.</p> <p>Example: Assume 'variable a' holds 10 and 'variable b' holds 20. </p> <p>(a = b) is not true.</p> </dd> <dt>&lt; &gt;</dt> <dd> <p>Checks whether the values of two operands are equal; if the values are not equal, then the condition becomes true.</p> <p>Example: (a &lt; &gt; b) is true.</p> </dd> <dt>&gt;</dt> <dd> <p>Checks whether the value of the left operand is greater than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt; b) is not true.</p> </dd> <dt>&lt;</dt> <dd> <p>Checks whether the value of the left operand is less than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt; b) is true.</p> </dd> <dt>&gt;=</dt> <dd> <p>Checks whether the value of the left operand is greater than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt;= b) is not true.</p> </dd> <dt>&lt;=</dt> <dd> <p>Checks whether the value of the left operand is less than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt;= b) is true.</p> </dd> <dt>AND, OR, IN, BETWEEN, LIKE, NOT, IS NULL</dt> <dd> <p>Logical operators.</p> </dd> </dl> <p> <i>Supported Partition Key Types</i>: The following are the supported partition keys.</p> <ul> <li> <p> <code>string</code> </p> </li> <li> <p> <code>date</code> </p> </li> <li> <p> <code>timestamp</code> </p> </li> <li> <p> <code>int</code> </p> </li> <li> <p> <code>bigint</code> </p> </li> <li> <p> <code>long</code> </p> </li> <li> <p> <code>tinyint</code> </p> </li> <li> <p> <code>smallint</code> </p> </li> <li> <p> <code>decimal</code> </p> </li> </ul> <p>If an type is encountered that is not valid, an exception is thrown. </p>",
			"routing": {
				"send": {
					"property": "Expression",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partitions Metadata"
					]
				}
			}
		},
		{
			"displayName": "Audit Context",
			"name": "AuditContext",
			"type": "json",
			"default": "{\n  \"RequestedColumns\": {},\n  \"AllColumnsRequested\": {}\n}",
			"description": "A structure containing Lake Formation audit context information.",
			"routing": {
				"send": {
					"property": "AuditContext",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partitions Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Supported Permission Types",
			"name": "SupportedPermissionTypes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of supported permission types. ",
			"routing": {
				"send": {
					"property": "SupportedPermissionTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partitions Metadata"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is not the first call to retrieve these partitions.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partitions Metadata"
					]
				}
			}
		},
		{
			"displayName": "Segment",
			"name": "Segment",
			"type": "json",
			"default": "{\n  \"TotalSegments\": {}\n}",
			"description": "The segment of the table's partitions to scan in this request.",
			"routing": {
				"send": {
					"property": "Segment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partitions Metadata"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of partitions to return in a single response.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partitions Metadata"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Partitions Metadata"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Table Metadata"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetUnfilteredTableMetadata",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Unfiltered Table Metadata",
					"value": "AWSGlue.GetUnfilteredTableMetadata"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Table Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The catalog ID where the table resides.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Table Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "(Required) Specifies the name of a database that contains the table.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Table Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "(Required) Specifies the name of a table for which you are requesting metadata.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Table Metadata"
					]
				}
			}
		},
		{
			"displayName": "Audit Context",
			"name": "AuditContext",
			"type": "json",
			"default": "{\n  \"RequestedColumns\": {},\n  \"AllColumnsRequested\": {}\n}",
			"description": "A structure containing Lake Formation audit context information.",
			"routing": {
				"send": {
					"property": "AuditContext",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Table Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Supported Permission Types",
			"name": "SupportedPermissionTypes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "(Required) A list of supported permission types. ",
			"routing": {
				"send": {
					"property": "SupportedPermissionTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Table Metadata"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Unfiltered Table Metadata"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetUserDefinedFunction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Defined Function"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetUserDefinedFunction",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get User Defined Function",
					"value": "AWSGlue.GetUserDefinedFunction"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Defined Function"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the function to be retrieved is located. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Defined Function"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the catalog database where the function is located.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Defined Function"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Function Name",
			"name": "FunctionName",
			"type": "string",
			"default": "",
			"description": "The name of the function.",
			"routing": {
				"send": {
					"property": "FunctionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Defined Function"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Defined Function"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetUserDefinedFunctions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Defined Functions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Defined Functions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Defined Functions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetUserDefinedFunctions",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get User Defined Functions",
					"value": "AWSGlue.GetUserDefinedFunctions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Defined Functions"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the functions to be retrieved are located. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Defined Functions"
					]
				}
			}
		},
		{
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the catalog database where the functions are located. If none is provided, functions from all the databases across the catalog will be returned.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Defined Functions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pattern",
			"name": "Pattern",
			"type": "string",
			"default": "",
			"description": "An optional function-name pattern string that filters the function definitions returned.",
			"routing": {
				"send": {
					"property": "Pattern",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Defined Functions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Defined Functions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of functions to return in one response.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Defined Functions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Defined Functions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetWorkflow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetWorkflow",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Workflow",
					"value": "AWSGlue.GetWorkflow"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the workflow to retrieve.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow"
					]
				}
			}
		},
		{
			"displayName": "Include Graph",
			"name": "IncludeGraph",
			"type": "boolean",
			"default": true,
			"description": "Specifies whether to include a graph when returning the workflow resource metadata.",
			"routing": {
				"send": {
					"property": "IncludeGraph",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetWorkflowRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetWorkflowRun",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Workflow Run",
					"value": "AWSGlue.GetWorkflowRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "Name of the workflow being run.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Run ID",
			"name": "RunId",
			"type": "string",
			"default": "",
			"description": "The ID of the workflow run.",
			"routing": {
				"send": {
					"property": "RunId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow Run"
					]
				}
			}
		},
		{
			"displayName": "Include Graph",
			"name": "IncludeGraph",
			"type": "boolean",
			"default": true,
			"description": "Specifies whether to include the workflow graph in response or not.",
			"routing": {
				"send": {
					"property": "IncludeGraph",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetWorkflowRunProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow Run Properties"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetWorkflowRunProperties",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Workflow Run Properties",
					"value": "AWSGlue.GetWorkflowRunProperties"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow Run Properties"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "Name of the workflow which was run.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow Run Properties"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Run ID",
			"name": "RunId",
			"type": "string",
			"default": "",
			"description": "The ID of the workflow run whose run properties should be returned.",
			"routing": {
				"send": {
					"property": "RunId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow Run Properties"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow Run Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.GetWorkflowRuns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow Runs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow Runs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow Runs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.GetWorkflowRuns",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Get Workflow Runs",
					"value": "AWSGlue.GetWorkflowRuns"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow Runs"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "Name of the workflow whose metadata of runs should be returned.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow Runs"
					]
				}
			}
		},
		{
			"displayName": "Include Graph",
			"name": "IncludeGraph",
			"type": "boolean",
			"default": true,
			"description": "Specifies whether to include the workflow graph in response or not.",
			"routing": {
				"send": {
					"property": "IncludeGraph",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow Runs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The maximum size of the response.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow Runs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of workflow runs to be included in the response.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow Runs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workflow Runs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.ImportCatalogToGlue",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Catalog To Glue"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.ImportCatalogToGlue",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Import Catalog To Glue",
					"value": "AWSGlue.ImportCatalogToGlue"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Catalog To Glue"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the catalog to import. Currently, this should be the Amazon Web Services account ID.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Catalog To Glue"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Catalog To Glue"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.ListBlueprints",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Blueprints"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Blueprints"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Blueprints"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.ListBlueprints",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue List Blueprints",
					"value": "AWSGlue.ListBlueprints"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Blueprints"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation request.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Blueprints"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum size of a list to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Blueprints"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "Filters the list by an Amazon Web Services resource tag.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Blueprints"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Blueprints"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.ListCrawlers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Crawlers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Crawlers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Crawlers"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.ListCrawlers",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue List Crawlers",
					"value": "AWSGlue.ListCrawlers"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Crawlers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum size of a list to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Crawlers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation request.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Crawlers"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "Specifies to return only these tagged resources.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Crawlers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Crawlers"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.ListCrawls",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Crawls"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.ListCrawls",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue List Crawls",
					"value": "AWSGlue.ListCrawls"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Crawls"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Crawler Name",
			"name": "CrawlerName",
			"type": "string",
			"default": "",
			"description": "The name of the crawler whose runs you want to retrieve.",
			"routing": {
				"send": {
					"property": "CrawlerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Crawls"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. The default is 20, and maximum is 100.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Crawls"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"FilterOperator\": {},\n    \"FieldValue\": {}\n  }\n]",
			"description": "Filters the crawls by the criteria you specify in a list of <code>CrawlsFilter</code> objects.",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Crawls"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Crawls"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Crawls"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.ListCustomEntityTypes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Custom Entity Types"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Custom Entity Types"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Custom Entity Types"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.ListCustomEntityTypes",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue List Custom Entity Types",
					"value": "AWSGlue.ListCustomEntityTypes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Custom Entity Types"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A paginated token to offset the results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Custom Entity Types"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Custom Entity Types"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Custom Entity Types"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.ListDataQualityResults",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Results"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Results"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Results"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.ListDataQualityResults",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue List Data Quality Results",
					"value": "AWSGlue.ListDataQualityResults"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Results"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "Filter",
			"type": "json",
			"default": "{\n  \"DataSource\": {\n    \"GlueTable\": {}\n  },\n  \"JobName\": {},\n  \"JobRunId\": {},\n  \"StartedAfter\": {},\n  \"StartedBefore\": {}\n}",
			"description": "The filter criteria.",
			"routing": {
				"send": {
					"property": "Filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Results"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A paginated token to offset the results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Results"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Results"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Results"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Rule Recommendation Runs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Rule Recommendation Runs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Rule Recommendation Runs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.ListDataQualityRuleRecommendationRuns",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue List Data Quality Rule Recommendation Runs",
					"value": "AWSGlue.ListDataQualityRuleRecommendationRuns"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Rule Recommendation Runs"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "Filter",
			"type": "json",
			"default": "{\n  \"DataSource\": {\n    \"GlueTable\": {}\n  },\n  \"StartedBefore\": {},\n  \"StartedAfter\": {}\n}",
			"description": "The filter criteria.",
			"routing": {
				"send": {
					"property": "Filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Rule Recommendation Runs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A paginated token to offset the results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Rule Recommendation Runs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Rule Recommendation Runs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Rule Recommendation Runs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Ruleset Evaluation Runs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Ruleset Evaluation Runs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Ruleset Evaluation Runs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.ListDataQualityRulesetEvaluationRuns",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue List Data Quality Ruleset Evaluation Runs",
					"value": "AWSGlue.ListDataQualityRulesetEvaluationRuns"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Ruleset Evaluation Runs"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "Filter",
			"type": "json",
			"default": "{\n  \"DataSource\": {\n    \"GlueTable\": {}\n  },\n  \"StartedBefore\": {},\n  \"StartedAfter\": {}\n}",
			"description": "The filter criteria.",
			"routing": {
				"send": {
					"property": "Filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Ruleset Evaluation Runs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A paginated token to offset the results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Ruleset Evaluation Runs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Ruleset Evaluation Runs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Ruleset Evaluation Runs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.ListDataQualityRulesets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Rulesets"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Rulesets"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Rulesets"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.ListDataQualityRulesets",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue List Data Quality Rulesets",
					"value": "AWSGlue.ListDataQualityRulesets"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Rulesets"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A paginated token to offset the results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Rulesets"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Rulesets"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "Filter",
			"type": "json",
			"default": "{\n  \"Description\": {},\n  \"CreatedBefore\": {},\n  \"CreatedAfter\": {},\n  \"LastModifiedBefore\": {},\n  \"LastModifiedAfter\": {},\n  \"TargetTable\": {}\n}",
			"description": "The filter criteria. ",
			"routing": {
				"send": {
					"property": "Filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Rulesets"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "A list of key-value pair tags.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Rulesets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Quality Rulesets"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.ListDevEndpoints",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dev Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dev Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dev Endpoints"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.ListDevEndpoints",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue List Dev Endpoints",
					"value": "AWSGlue.ListDevEndpoints"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dev Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation request.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dev Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum size of a list to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dev Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "Specifies to return only these tagged resources.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dev Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dev Endpoints"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.ListJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.ListJobs",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue List Jobs",
					"value": "AWSGlue.ListJobs"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation request.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum size of a list to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "Specifies to return only these tagged resources.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.ListMLTransforms",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List ML Transforms"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List ML Transforms"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List ML Transforms"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.ListMLTransforms",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue List ML Transforms",
					"value": "AWSGlue.ListMLTransforms"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List ML Transforms"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation request.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List ML Transforms"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum size of a list to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List ML Transforms"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "Filter",
			"type": "json",
			"default": "{\n  \"TransformType\": {},\n  \"Status\": {},\n  \"GlueVersion\": {},\n  \"CreatedBefore\": {},\n  \"CreatedAfter\": {},\n  \"LastModifiedBefore\": {},\n  \"LastModifiedAfter\": {},\n  \"Schema\": {}\n}",
			"description": "A <code>TransformFilterCriteria</code> used to filter the machine learning transforms.",
			"routing": {
				"send": {
					"property": "Filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List ML Transforms"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "Sort",
			"type": "json",
			"default": "{\n  \"SortDirection\": {}\n}",
			"description": "A <code>TransformSortCriteria</code> used to sort the machine learning transforms.",
			"routing": {
				"send": {
					"property": "Sort",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List ML Transforms"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "Specifies to return only these tagged resources.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List ML Transforms"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List ML Transforms"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.ListRegistries",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Registries"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Registries"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Registries"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.ListRegistries",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue List Registries",
					"value": "AWSGlue.ListRegistries"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Registries"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "Maximum number of results required per page. If the value is not supplied, this will be defaulted to 25 per page.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Registries"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Registries"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Registries"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.ListSchemaVersions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schema Versions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schema Versions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schema Versions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.ListSchemaVersions",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue List Schema Versions",
					"value": "AWSGlue.ListSchemaVersions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schema Versions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Schema ID",
			"name": "SchemaId",
			"type": "json",
			"default": "{\n  \"SchemaName\": {},\n  \"RegistryName\": {}\n}",
			"description": "<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "SchemaId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schema Versions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "Maximum number of results required per page. If the value is not supplied, this will be defaulted to 25 per page.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schema Versions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schema Versions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schema Versions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.ListSchemas",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schemas"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schemas"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schemas"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.ListSchemas",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue List Schemas",
					"value": "AWSGlue.ListSchemas"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schemas"
					]
				}
			}
		},
		{
			"displayName": "Registry ID",
			"name": "RegistryId",
			"type": "json",
			"default": "{\n  \"RegistryArn\": {}\n}",
			"description": "A wrapper structure that may contain the registry name and Amazon Resource Name (ARN).",
			"routing": {
				"send": {
					"property": "RegistryId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schemas"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "Maximum number of results required per page. If the value is not supplied, this will be defaulted to 25 per page.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schemas"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schemas"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schemas"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.ListSessions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sessions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sessions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sessions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.ListSessions",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue List Sessions",
					"value": "AWSGlue.ListSessions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sessions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next set of results, or null if there are no more result. ",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sessions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results. ",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sessions"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "Tags belonging to the session. ",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sessions"
					]
				}
			}
		},
		{
			"displayName": "Request Origin",
			"name": "RequestOrigin",
			"type": "string",
			"default": "",
			"description": "The origin of the request. ",
			"routing": {
				"send": {
					"property": "RequestOrigin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sessions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sessions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.ListStatements",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Statements"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.ListStatements",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue List Statements",
					"value": "AWSGlue.ListStatements"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Statements"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Session ID",
			"name": "SessionId",
			"type": "string",
			"default": "",
			"description": "The Session ID of the statements.",
			"routing": {
				"send": {
					"property": "SessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Statements"
					]
				}
			}
		},
		{
			"displayName": "Request Origin",
			"name": "RequestOrigin",
			"type": "string",
			"default": "",
			"description": "The origin of the request to list statements.",
			"routing": {
				"send": {
					"property": "RequestOrigin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Statements"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Statements"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Statements"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.ListTriggers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Triggers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Triggers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Triggers"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.ListTriggers",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue List Triggers",
					"value": "AWSGlue.ListTriggers"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Triggers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation request.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Triggers"
					]
				}
			}
		},
		{
			"displayName": "Dependent Job Name",
			"name": "DependentJobName",
			"type": "string",
			"default": "",
			"description": " The name of the job for which to retrieve triggers. The trigger that can start this job is returned. If there is no such trigger, all triggers are returned.",
			"routing": {
				"send": {
					"property": "DependentJobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Triggers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum size of a list to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Triggers"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "Specifies to return only these tagged resources.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Triggers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Triggers"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.ListWorkflows",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Workflows"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Workflows"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Workflows"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.ListWorkflows",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue List Workflows",
					"value": "AWSGlue.ListWorkflows"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Workflows"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation request.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Workflows"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum size of a list to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Workflows"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Workflows"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Data Catalog Encryption Settings"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.PutDataCatalogEncryptionSettings",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Put Data Catalog Encryption Settings",
					"value": "AWSGlue.PutDataCatalogEncryptionSettings"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Data Catalog Encryption Settings"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog to set the security configuration for. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Data Catalog Encryption Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data Catalog Encryption Settings",
			"name": "DataCatalogEncryptionSettings",
			"type": "json",
			"default": "{\n  \"EncryptionAtRest\": {\n    \"CatalogEncryptionMode\": {},\n    \"SseAwsKmsKeyId\": {}\n  },\n  \"ConnectionPasswordEncryption\": {}\n}",
			"description": "The security configuration to set.",
			"routing": {
				"send": {
					"property": "DataCatalogEncryptionSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Data Catalog Encryption Settings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Data Catalog Encryption Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.PutResourcePolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.PutResourcePolicy",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Put Resource Policy",
					"value": "AWSGlue.PutResourcePolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Policy In JSON",
			"name": "PolicyInJson",
			"type": "string",
			"default": "",
			"description": "Contains the policy document to set, in JSON format.",
			"routing": {
				"send": {
					"property": "PolicyInJson",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "Do not use. For internal use only.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Policy Hash Condition",
			"name": "PolicyHashCondition",
			"type": "string",
			"default": "",
			"description": "The hash value returned when the previous policy was set using <code>PutResourcePolicy</code>. Its purpose is to prevent concurrent modifications of a policy. Do not use this parameter if no previous policy has been set.",
			"routing": {
				"send": {
					"property": "PolicyHashCondition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Policy Exists Condition",
			"name": "PolicyExistsCondition",
			"type": "options",
			"default": "MUST_EXIST",
			"description": "A value of <code>MUST_EXIST</code> is used to update a policy. A value of <code>NOT_EXIST</code> is used to create a new policy. If a value of <code>NONE</code> or a null value is used, the call does not depend on the existence of a policy.",
			"options": [
				{
					"name": "MUST EXIST",
					"value": "MUST_EXIST"
				},
				{
					"name": "NOT EXIST",
					"value": "NOT_EXIST"
				},
				{
					"name": "NONE",
					"value": "NONE"
				}
			],
			"routing": {
				"send": {
					"property": "PolicyExistsCondition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Enable Hybrid",
			"name": "EnableHybrid",
			"type": "options",
			"default": "TRUE",
			"description": "<p>If <code>'TRUE'</code>, indicates that you are using both methods to grant cross-account access to Data Catalog resources:</p> <ul> <li> <p>By directly updating the resource policy with <code>PutResourePolicy</code> </p> </li> <li> <p>By using the <b>Grant permissions</b> command on the Amazon Web Services Management Console.</p> </li> </ul> <p>Must be set to <code>'TRUE'</code> if you have already used the Management Console to grant cross-account access, otherwise the call fails. Default is 'FALSE'.</p>",
			"options": [
				{
					"name": "TRUE",
					"value": "TRUE"
				},
				{
					"name": "FALSE",
					"value": "FALSE"
				}
			],
			"routing": {
				"send": {
					"property": "EnableHybrid",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Schema Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.PutSchemaVersionMetadata",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Put Schema Version Metadata",
					"value": "AWSGlue.PutSchemaVersionMetadata"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Schema Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "Schema ID",
			"name": "SchemaId",
			"type": "json",
			"default": "{\n  \"SchemaName\": {},\n  \"RegistryName\": {}\n}",
			"description": "The unique ID for the schema.",
			"routing": {
				"send": {
					"property": "SchemaId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Schema Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "Schema Version Number",
			"name": "SchemaVersionNumber",
			"type": "json",
			"default": "{\n  \"VersionNumber\": {}\n}",
			"description": "The version number of the schema.",
			"routing": {
				"send": {
					"property": "SchemaVersionNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Schema Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "Schema Version ID",
			"name": "SchemaVersionId",
			"type": "string",
			"default": "",
			"description": "The unique version ID of the schema version.",
			"routing": {
				"send": {
					"property": "SchemaVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Schema Version Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Metadata Key Value",
			"name": "MetadataKeyValue",
			"type": "json",
			"default": "{\n  \"MetadataValue\": {}\n}",
			"description": "The metadata key's corresponding value.",
			"routing": {
				"send": {
					"property": "MetadataKeyValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Schema Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Schema Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.PutWorkflowRunProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Workflow Run Properties"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.PutWorkflowRunProperties",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Put Workflow Run Properties",
					"value": "AWSGlue.PutWorkflowRunProperties"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Workflow Run Properties"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "Name of the workflow which was run.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Workflow Run Properties"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Run ID",
			"name": "RunId",
			"type": "string",
			"default": "",
			"description": "The ID of the workflow run for which the run properties should be updated.",
			"routing": {
				"send": {
					"property": "RunId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Workflow Run Properties"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Run Properties",
			"name": "RunProperties",
			"type": "json",
			"default": "{}",
			"description": "The properties to put for the specified run.",
			"routing": {
				"send": {
					"property": "RunProperties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Workflow Run Properties"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Workflow Run Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Query Schema Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.QuerySchemaVersionMetadata",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Query Schema Version Metadata",
					"value": "AWSGlue.QuerySchemaVersionMetadata"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Query Schema Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "Schema ID",
			"name": "SchemaId",
			"type": "json",
			"default": "{\n  \"SchemaName\": {},\n  \"RegistryName\": {}\n}",
			"description": "A wrapper structure that may contain the schema name and Amazon Resource Name (ARN).",
			"routing": {
				"send": {
					"property": "SchemaId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Query Schema Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "Schema Version Number",
			"name": "SchemaVersionNumber",
			"type": "json",
			"default": "{\n  \"VersionNumber\": {}\n}",
			"description": "The version number of the schema.",
			"routing": {
				"send": {
					"property": "SchemaVersionNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Query Schema Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "Schema Version ID",
			"name": "SchemaVersionId",
			"type": "string",
			"default": "",
			"description": "The unique version ID of the schema version.",
			"routing": {
				"send": {
					"property": "SchemaVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Query Schema Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "Metadata List",
			"name": "MetadataList",
			"type": "json",
			"default": "[\n  {\n    \"MetadataValue\": {}\n  }\n]",
			"description": "Search key-value pairs for metadata, if they are not provided all the metadata information will be fetched.",
			"routing": {
				"send": {
					"property": "MetadataList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Query Schema Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "Maximum number of results required per page. If the value is not supplied, this will be defaulted to 25 per page.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Query Schema Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Query Schema Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Query Schema Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.RegisterSchemaVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Schema Version"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.RegisterSchemaVersion",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Register Schema Version",
					"value": "AWSGlue.RegisterSchemaVersion"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Schema Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Schema ID",
			"name": "SchemaId",
			"type": "json",
			"default": "{\n  \"SchemaName\": {},\n  \"RegistryName\": {}\n}",
			"description": "<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "SchemaId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Schema Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Schema Definition",
			"name": "SchemaDefinition",
			"type": "string",
			"default": "",
			"description": "The schema definition using the <code>DataFormat</code> setting for the <code>SchemaName</code>.",
			"routing": {
				"send": {
					"property": "SchemaDefinition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Schema Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Schema Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Schema Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.RemoveSchemaVersionMetadata",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Remove Schema Version Metadata",
					"value": "AWSGlue.RemoveSchemaVersionMetadata"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Schema Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "Schema ID",
			"name": "SchemaId",
			"type": "json",
			"default": "{\n  \"SchemaName\": {},\n  \"RegistryName\": {}\n}",
			"description": "A wrapper structure that may contain the schema name and Amazon Resource Name (ARN).",
			"routing": {
				"send": {
					"property": "SchemaId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Schema Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "Schema Version Number",
			"name": "SchemaVersionNumber",
			"type": "json",
			"default": "{\n  \"VersionNumber\": {}\n}",
			"description": "The version number of the schema.",
			"routing": {
				"send": {
					"property": "SchemaVersionNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Schema Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "Schema Version ID",
			"name": "SchemaVersionId",
			"type": "string",
			"default": "",
			"description": "The unique version ID of the schema version.",
			"routing": {
				"send": {
					"property": "SchemaVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Schema Version Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Metadata Key Value",
			"name": "MetadataKeyValue",
			"type": "json",
			"default": "{\n  \"MetadataValue\": {}\n}",
			"description": "The value of the metadata key.",
			"routing": {
				"send": {
					"property": "MetadataKeyValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Schema Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Schema Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.ResetJobBookmark",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reset Job Bookmark"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.ResetJobBookmark",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Reset Job Bookmark",
					"value": "AWSGlue.ResetJobBookmark"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reset Job Bookmark"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Name",
			"name": "JobName",
			"type": "string",
			"default": "",
			"description": "The name of the job in question.",
			"routing": {
				"send": {
					"property": "JobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reset Job Bookmark"
					]
				}
			}
		},
		{
			"displayName": "Run ID",
			"name": "RunId",
			"type": "string",
			"default": "",
			"description": "The unique run identifier associated with this job run.",
			"routing": {
				"send": {
					"property": "RunId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reset Job Bookmark"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reset Job Bookmark"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.ResumeWorkflowRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resume Workflow Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.ResumeWorkflowRun",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Resume Workflow Run",
					"value": "AWSGlue.ResumeWorkflowRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resume Workflow Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the workflow to resume.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resume Workflow Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Run ID",
			"name": "RunId",
			"type": "string",
			"default": "",
			"description": "The ID of the workflow run to resume.",
			"routing": {
				"send": {
					"property": "RunId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resume Workflow Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Node Ids",
			"name": "NodeIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of the node IDs for the nodes you want to restart. The nodes that are to be restarted must have a run attempt in the original run.",
			"routing": {
				"send": {
					"property": "NodeIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resume Workflow Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resume Workflow Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.RunStatement",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Run Statement"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.RunStatement",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Run Statement",
					"value": "AWSGlue.RunStatement"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Run Statement"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Session ID",
			"name": "SessionId",
			"type": "string",
			"default": "",
			"description": "The Session Id of the statement to be run.",
			"routing": {
				"send": {
					"property": "SessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Run Statement"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Code",
			"name": "Code",
			"type": "string",
			"default": "",
			"description": "The statement code to be run.",
			"routing": {
				"send": {
					"property": "Code",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Run Statement"
					]
				}
			}
		},
		{
			"displayName": "Request Origin",
			"name": "RequestOrigin",
			"type": "string",
			"default": "",
			"description": "The origin of the request.",
			"routing": {
				"send": {
					"property": "RequestOrigin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Run Statement"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Run Statement"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.SearchTables",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Tables"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Tables"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Tables"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.SearchTables",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Search Tables",
					"value": "AWSGlue.SearchTables"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Tables"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "A unique identifier, consisting of <code> <i>account_id</i> </code>.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Tables"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, included if this is a continuation call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Tables"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {},\n    \"Comparator\": {}\n  }\n]",
			"description": "<p>A list of key-value pairs, and a comparator used to filter the search results. Returns all entities matching the predicate.</p> <p>The <code>Comparator</code> member of the <code>PropertyPredicate</code> struct is used only for time fields, and can be omitted for other field types. Also, when comparing string values, such as when <code>Key=Name</code>, a fuzzy match algorithm is used. The <code>Key</code> field (for example, the value of the <code>Name</code> field) is split on certain punctuation characters, for example, -, :, #, etc. into tokens. Then each token is exact-match compared with the <code>Value</code> member of <code>PropertyPredicate</code>. For example, if <code>Key=Name</code> and <code>Value=link</code>, tables named <code>customer-link</code> and <code>xx-link-yy</code> are returned, but <code>xxlinkyy</code> is not returned.</p>",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Tables"
					]
				}
			}
		},
		{
			"displayName": "Search Text",
			"name": "SearchText",
			"type": "string",
			"default": "",
			"description": "<p>A string used for a text search.</p> <p>Specifying a value in quotes filters based on an exact match to the value.</p>",
			"routing": {
				"send": {
					"property": "SearchText",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Tables"
					]
				}
			}
		},
		{
			"displayName": "Sort Criteria",
			"name": "SortCriteria",
			"type": "json",
			"default": "[\n  {\n    \"Sort\": {}\n  }\n]",
			"description": "A list of criteria for sorting the results by a field name, in an ascending or descending order.",
			"routing": {
				"send": {
					"property": "SortCriteria",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Tables"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of tables to return in a single response.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Tables"
					]
				}
			}
		},
		{
			"displayName": "Resource Share Type",
			"name": "ResourceShareType",
			"type": "options",
			"default": "FOREIGN",
			"description": "<p>Allows you to specify that you want to search the tables shared with your account. The allowable values are <code>FOREIGN</code> or <code>ALL</code>. </p> <ul> <li> <p>If set to <code>FOREIGN</code>, will search the tables shared with your account. </p> </li> <li> <p>If set to <code>ALL</code>, will search the tables shared with your account, as well as the tables in yor local account. </p> </li> </ul>",
			"options": [
				{
					"name": "FOREIGN",
					"value": "FOREIGN"
				},
				{
					"name": "ALL",
					"value": "ALL"
				},
				{
					"name": "FEDERATED",
					"value": "FEDERATED"
				}
			],
			"routing": {
				"send": {
					"property": "ResourceShareType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Tables"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Tables"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.StartBlueprintRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Blueprint Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.StartBlueprintRun",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Start Blueprint Run",
					"value": "AWSGlue.StartBlueprintRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Blueprint Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Blueprint Name",
			"name": "BlueprintName",
			"type": "string",
			"default": "",
			"description": "The name of the blueprint.",
			"routing": {
				"send": {
					"property": "BlueprintName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Blueprint Run"
					]
				}
			}
		},
		{
			"displayName": "Parameters",
			"name": "Parameters",
			"type": "string",
			"default": "",
			"description": "Specifies the parameters as a <code>BlueprintParameters</code> object.",
			"routing": {
				"send": {
					"property": "Parameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Blueprint Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Role Arn",
			"name": "RoleArn",
			"type": "string",
			"default": "",
			"description": "Specifies the IAM role used to create the workflow.",
			"routing": {
				"send": {
					"property": "RoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Blueprint Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Blueprint Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.StartCrawler",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Crawler"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.StartCrawler",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Start Crawler",
					"value": "AWSGlue.StartCrawler"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Crawler"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "Name of the crawler to start.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Crawler"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Crawler"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.StartCrawlerSchedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Crawler Schedule"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.StartCrawlerSchedule",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Start Crawler Schedule",
					"value": "AWSGlue.StartCrawlerSchedule"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Crawler Schedule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Crawler Name",
			"name": "CrawlerName",
			"type": "string",
			"default": "",
			"description": "Name of the crawler to schedule.",
			"routing": {
				"send": {
					"property": "CrawlerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Crawler Schedule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Crawler Schedule"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Data Quality Rule Recommendation Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.StartDataQualityRuleRecommendationRun",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Start Data Quality Rule Recommendation Run",
					"value": "AWSGlue.StartDataQualityRuleRecommendationRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Data Quality Rule Recommendation Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data Source",
			"name": "DataSource",
			"type": "json",
			"default": "{\n  \"GlueTable\": {\n    \"DatabaseName\": {},\n    \"TableName\": {},\n    \"CatalogId\": {},\n    \"ConnectionName\": {},\n    \"AdditionalOptions\": {}\n  }\n}",
			"description": "The data source (Glue table) associated with this run.",
			"routing": {
				"send": {
					"property": "DataSource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Data Quality Rule Recommendation Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Role",
			"name": "Role",
			"type": "string",
			"default": "",
			"description": "An IAM role supplied to encrypt the results of the run.",
			"routing": {
				"send": {
					"property": "Role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Data Quality Rule Recommendation Run"
					]
				}
			}
		},
		{
			"displayName": "Number Of Workers",
			"name": "NumberOfWorkers",
			"type": "number",
			"default": 0,
			"description": "The number of <code>G.1X</code> workers to be used in the run. The default is 5.",
			"routing": {
				"send": {
					"property": "NumberOfWorkers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Data Quality Rule Recommendation Run"
					]
				}
			}
		},
		{
			"displayName": "Timeout",
			"name": "Timeout",
			"type": "number",
			"default": 0,
			"description": "The timeout for a run in minutes. This is the maximum time that a run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).",
			"routing": {
				"send": {
					"property": "Timeout",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Data Quality Rule Recommendation Run"
					]
				}
			}
		},
		{
			"displayName": "Created Ruleset Name",
			"name": "CreatedRulesetName",
			"type": "string",
			"default": "",
			"description": "A name for the ruleset.",
			"routing": {
				"send": {
					"property": "CreatedRulesetName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Data Quality Rule Recommendation Run"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "Used for idempotency and is recommended to be set to a random ID (such as a UUID) to avoid creating or starting multiple instances of the same resource.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Data Quality Rule Recommendation Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Data Quality Rule Recommendation Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Data Quality Ruleset Evaluation Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.StartDataQualityRulesetEvaluationRun",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Start Data Quality Ruleset Evaluation Run",
					"value": "AWSGlue.StartDataQualityRulesetEvaluationRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Data Quality Ruleset Evaluation Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data Source",
			"name": "DataSource",
			"type": "json",
			"default": "{\n  \"GlueTable\": {\n    \"DatabaseName\": {},\n    \"TableName\": {},\n    \"CatalogId\": {},\n    \"ConnectionName\": {},\n    \"AdditionalOptions\": {}\n  }\n}",
			"description": "The data source (Glue table) associated with this run.",
			"routing": {
				"send": {
					"property": "DataSource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Data Quality Ruleset Evaluation Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Role",
			"name": "Role",
			"type": "string",
			"default": "",
			"description": "An IAM role supplied to encrypt the results of the run.",
			"routing": {
				"send": {
					"property": "Role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Data Quality Ruleset Evaluation Run"
					]
				}
			}
		},
		{
			"displayName": "Number Of Workers",
			"name": "NumberOfWorkers",
			"type": "number",
			"default": 0,
			"description": "The number of <code>G.1X</code> workers to be used in the run. The default is 5.",
			"routing": {
				"send": {
					"property": "NumberOfWorkers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Data Quality Ruleset Evaluation Run"
					]
				}
			}
		},
		{
			"displayName": "Timeout",
			"name": "Timeout",
			"type": "number",
			"default": 0,
			"description": "The timeout for a run in minutes. This is the maximum time that a run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).",
			"routing": {
				"send": {
					"property": "Timeout",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Data Quality Ruleset Evaluation Run"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "Used for idempotency and is recommended to be set to a random ID (such as a UUID) to avoid creating or starting multiple instances of the same resource.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Data Quality Ruleset Evaluation Run"
					]
				}
			}
		},
		{
			"displayName": "Additional Run Options",
			"name": "AdditionalRunOptions",
			"type": "json",
			"default": "{\n  \"ResultsS3Prefix\": {}\n}",
			"description": "Additional run options you can specify for an evaluation run.",
			"routing": {
				"send": {
					"property": "AdditionalRunOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Data Quality Ruleset Evaluation Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Ruleset Names",
			"name": "RulesetNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of ruleset names.",
			"routing": {
				"send": {
					"property": "RulesetNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Data Quality Ruleset Evaluation Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Data Quality Ruleset Evaluation Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Export Labels Task Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.StartExportLabelsTaskRun",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Start Export Labels Task Run",
					"value": "AWSGlue.StartExportLabelsTaskRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Export Labels Task Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Transform ID",
			"name": "TransformId",
			"type": "string",
			"default": "",
			"description": "The unique identifier of the machine learning transform.",
			"routing": {
				"send": {
					"property": "TransformId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Export Labels Task Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Output S 3 Path",
			"name": "OutputS3Path",
			"type": "string",
			"default": "",
			"description": "The Amazon S3 path where you export the labels.",
			"routing": {
				"send": {
					"property": "OutputS3Path",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Export Labels Task Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Export Labels Task Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Import Labels Task Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.StartImportLabelsTaskRun",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Start Import Labels Task Run",
					"value": "AWSGlue.StartImportLabelsTaskRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Import Labels Task Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Transform ID",
			"name": "TransformId",
			"type": "string",
			"default": "",
			"description": "The unique identifier of the machine learning transform.",
			"routing": {
				"send": {
					"property": "TransformId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Import Labels Task Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input S 3 Path",
			"name": "InputS3Path",
			"type": "string",
			"default": "",
			"description": "The Amazon Simple Storage Service (Amazon S3) path from where you import the labels.",
			"routing": {
				"send": {
					"property": "InputS3Path",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Import Labels Task Run"
					]
				}
			}
		},
		{
			"displayName": "Replace All Labels",
			"name": "ReplaceAllLabels",
			"type": "boolean",
			"default": true,
			"description": "Indicates whether to overwrite your existing labels.",
			"routing": {
				"send": {
					"property": "ReplaceAllLabels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Import Labels Task Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Import Labels Task Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.StartJobRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.StartJobRun",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Start Job Run",
					"value": "AWSGlue.StartJobRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Name",
			"name": "JobName",
			"type": "string",
			"default": "",
			"description": "The name of the job definition to use.",
			"routing": {
				"send": {
					"property": "JobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Job Run ID",
			"name": "JobRunId",
			"type": "string",
			"default": "",
			"description": "The ID of a previous <code>JobRun</code> to retry.",
			"routing": {
				"send": {
					"property": "JobRunId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Arguments",
			"name": "Arguments",
			"type": "json",
			"default": "{}",
			"description": "<p>The job arguments specifically for this run. For this job run, they replace the default arguments set in the job definition itself.</p> <p>You can specify arguments here that your own job-execution script consumes, as well as arguments that Glue itself consumes.</p> <p>Job arguments may be logged. Do not pass plaintext secrets as arguments. Retrieve secrets from a Glue Connection, Secrets Manager or other secret management mechanism if you intend to keep them within the Job. </p> <p>For information about how to specify and consume your own Job arguments, see the <a href=\"https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-calling.html\">Calling Glue APIs in Python</a> topic in the developer guide.</p> <p>For information about the key-value pairs that Glue consumes to set up your job, see the <a href=\"https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html\">Special Parameters Used by Glue</a> topic in the developer guide.</p>",
			"routing": {
				"send": {
					"property": "Arguments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Allocated Capacity",
			"name": "AllocatedCapacity",
			"type": "number",
			"default": 0,
			"description": "<p>This field is deprecated. Use <code>MaxCapacity</code> instead.</p> <p>The number of Glue data processing units (DPUs) to allocate to this JobRun. You can allocate a minimum of 2 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href=\"https://aws.amazon.com/glue/pricing/\">Glue pricing page</a>.</p>This property is deprecated, use MaxCapacity instead.",
			"routing": {
				"send": {
					"property": "AllocatedCapacity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Timeout",
			"name": "Timeout",
			"type": "number",
			"default": 0,
			"description": "<p>The <code>JobRun</code> timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters <code>TIMEOUT</code> status. This value overrides the timeout value set in the parent job.</p> <p>Streaming jobs do not have a timeout. The default for non-streaming jobs is 2,880 minutes (48 hours).</p>",
			"routing": {
				"send": {
					"property": "Timeout",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Max Capacity",
			"name": "MaxCapacity",
			"type": "number",
			"default": 0,
			"description": "<p>The number of Glue data processing units (DPUs) that can be allocated when this job runs. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href=\"https://aws.amazon.com/glue/pricing/\">Glue pricing page</a>.</p> <p>Do not set <code>Max Capacity</code> if using <code>WorkerType</code> and <code>NumberOfWorkers</code>.</p> <p>The value that can be allocated for <code>MaxCapacity</code> depends on whether you are running a Python shell job, or an Apache Spark ETL job:</p> <ul> <li> <p>When you specify a Python shell job (<code>JobCommand.Name</code>=\"pythonshell\"), you can allocate either 0.0625 or 1 DPU. The default is 0.0625 DPU.</p> </li> <li> <p>When you specify an Apache Spark ETL job (<code>JobCommand.Name</code>=\"glueetl\"), you can allocate a minimum of 2 DPUs. The default is 10 DPUs. This job type cannot have a fractional DPU allocation.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "MaxCapacity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Security Configuration",
			"name": "SecurityConfiguration",
			"type": "string",
			"default": "",
			"description": "The name of the <code>SecurityConfiguration</code> structure to be used with this job run.",
			"routing": {
				"send": {
					"property": "SecurityConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Notification Property",
			"name": "NotificationProperty",
			"type": "json",
			"default": "{}",
			"description": "Specifies configuration properties of a job run notification.",
			"routing": {
				"send": {
					"property": "NotificationProperty",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Worker Type",
			"name": "WorkerType",
			"type": "options",
			"default": "Standard",
			"description": "<p>The type of predefined worker that is allocated when a job runs. Accepts a value of Standard, G.1X, G.2X, or G.025X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 64GB disk, and 1 executor per worker.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker provides 8 vCPU, 32 GB of memory and a 128GB disk, and 1 executor per worker.</p> </li> <li> <p>For the <code>G.025X</code> worker type, each worker maps to 0.25 DPU (2 vCPU, 4 GB of memory, 64 GB disk), and provides 1 executor per worker. We recommend this worker type for low volume streaming jobs. This worker type is only available for Glue version 3.0 streaming jobs.</p> </li> </ul>",
			"options": [
				{
					"name": "Standard",
					"value": "Standard"
				},
				{
					"name": "G 1 X",
					"value": "G.1X"
				},
				{
					"name": "G 2 X",
					"value": "G.2X"
				},
				{
					"name": "G 025 X",
					"value": "G.025X"
				}
			],
			"routing": {
				"send": {
					"property": "WorkerType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Number Of Workers",
			"name": "NumberOfWorkers",
			"type": "number",
			"default": 0,
			"description": "The number of workers of a defined <code>workerType</code> that are allocated when a job runs.",
			"routing": {
				"send": {
					"property": "NumberOfWorkers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Execution Class",
			"name": "ExecutionClass",
			"type": "options",
			"default": "FLEX",
			"description": "<p>Indicates whether the job is run with a standard or flexible execution class. The standard execution-class is ideal for time-sensitive workloads that require fast job startup and dedicated resources.</p> <p>The flexible execution class is appropriate for time-insensitive jobs whose start and completion times may vary. </p> <p>Only jobs with Glue version 3.0 and above and command type <code>glueetl</code> will be allowed to set <code>ExecutionClass</code> to <code>FLEX</code>. The flexible execution class is available for Spark jobs.</p>",
			"options": [
				{
					"name": "FLEX",
					"value": "FLEX"
				},
				{
					"name": "STANDARD",
					"value": "STANDARD"
				}
			],
			"routing": {
				"send": {
					"property": "ExecutionClass",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start ML Evaluation Task Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.StartMLEvaluationTaskRun",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Start ML Evaluation Task Run",
					"value": "AWSGlue.StartMLEvaluationTaskRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start ML Evaluation Task Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Transform ID",
			"name": "TransformId",
			"type": "string",
			"default": "",
			"description": "The unique identifier of the machine learning transform.",
			"routing": {
				"send": {
					"property": "TransformId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start ML Evaluation Task Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start ML Evaluation Task Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start ML Labeling Set Generation Task Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.StartMLLabelingSetGenerationTaskRun",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Start ML Labeling Set Generation Task Run",
					"value": "AWSGlue.StartMLLabelingSetGenerationTaskRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start ML Labeling Set Generation Task Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Transform ID",
			"name": "TransformId",
			"type": "string",
			"default": "",
			"description": "The unique identifier of the machine learning transform.",
			"routing": {
				"send": {
					"property": "TransformId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start ML Labeling Set Generation Task Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Output S 3 Path",
			"name": "OutputS3Path",
			"type": "string",
			"default": "",
			"description": "The Amazon Simple Storage Service (Amazon S3) path where you generate the labeling set.",
			"routing": {
				"send": {
					"property": "OutputS3Path",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start ML Labeling Set Generation Task Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start ML Labeling Set Generation Task Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.StartTrigger",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Trigger"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.StartTrigger",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Start Trigger",
					"value": "AWSGlue.StartTrigger"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Trigger"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the trigger to start.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Trigger"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Trigger"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.StartWorkflowRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Workflow Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.StartWorkflowRun",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Start Workflow Run",
					"value": "AWSGlue.StartWorkflowRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Workflow Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the workflow to start.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Workflow Run"
					]
				}
			}
		},
		{
			"displayName": "Run Properties",
			"name": "RunProperties",
			"type": "json",
			"default": "{}",
			"description": "The workflow run properties for the new workflow run.",
			"routing": {
				"send": {
					"property": "RunProperties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Workflow Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Workflow Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.StopCrawler",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Crawler"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.StopCrawler",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Stop Crawler",
					"value": "AWSGlue.StopCrawler"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Crawler"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "Name of the crawler to stop.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Crawler"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Crawler"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.StopCrawlerSchedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Crawler Schedule"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.StopCrawlerSchedule",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Stop Crawler Schedule",
					"value": "AWSGlue.StopCrawlerSchedule"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Crawler Schedule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Crawler Name",
			"name": "CrawlerName",
			"type": "string",
			"default": "",
			"description": "Name of the crawler whose schedule state to set.",
			"routing": {
				"send": {
					"property": "CrawlerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Crawler Schedule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Crawler Schedule"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.StopSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Session"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.StopSession",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Stop Session",
					"value": "AWSGlue.StopSession"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Session"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The ID of the session to be stopped.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Session"
					]
				}
			}
		},
		{
			"displayName": "Request Origin",
			"name": "RequestOrigin",
			"type": "string",
			"default": "",
			"description": "The origin of the request.",
			"routing": {
				"send": {
					"property": "RequestOrigin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Session"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Session"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.StopTrigger",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Trigger"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.StopTrigger",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Stop Trigger",
					"value": "AWSGlue.StopTrigger"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Trigger"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the trigger to stop.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Trigger"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Trigger"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.StopWorkflowRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Workflow Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.StopWorkflowRun",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Stop Workflow Run",
					"value": "AWSGlue.StopWorkflowRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Workflow Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the workflow to stop.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Workflow Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Run ID",
			"name": "RunId",
			"type": "string",
			"default": "",
			"description": "The ID of the workflow run to stop.",
			"routing": {
				"send": {
					"property": "RunId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Workflow Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Workflow Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.TagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.TagResource",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Tag Resource",
					"value": "AWSGlue.TagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The ARN of the Glue resource to which to add the tags. For more information about Glue resource ARNs, see the <a href=\"https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-common.html#aws-glue-api-regex-aws-glue-arn-id\">Glue ARN string pattern</a>.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags To Add",
			"name": "TagsToAdd",
			"type": "json",
			"default": "{}",
			"description": "Tags to add to this resource.",
			"routing": {
				"send": {
					"property": "TagsToAdd",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UntagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UntagResource",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Untag Resource",
					"value": "AWSGlue.UntagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource from which to remove the tags.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags To Remove",
			"name": "TagsToRemove",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Tags to remove from this resource.",
			"routing": {
				"send": {
					"property": "TagsToRemove",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UpdateBlueprint",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Blueprint"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UpdateBlueprint",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Update Blueprint",
					"value": "AWSGlue.UpdateBlueprint"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Blueprint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the blueprint.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Blueprint"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the blueprint.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Blueprint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Blueprint Location",
			"name": "BlueprintLocation",
			"type": "string",
			"default": "",
			"description": "Specifies a path in Amazon S3 where the blueprint is published.",
			"routing": {
				"send": {
					"property": "BlueprintLocation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Blueprint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Blueprint"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UpdateClassifier",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Classifier"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UpdateClassifier",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Update Classifier",
					"value": "AWSGlue.UpdateClassifier"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Classifier"
					]
				}
			}
		},
		{
			"displayName": "Grok Classifier",
			"name": "GrokClassifier",
			"type": "json",
			"default": "{\n  \"Classification\": {},\n  \"GrokPattern\": {},\n  \"CustomPatterns\": {}\n}",
			"description": "A <code>GrokClassifier</code> object with updated fields.",
			"routing": {
				"send": {
					"property": "GrokClassifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Classifier"
					]
				}
			}
		},
		{
			"displayName": "XML Classifier",
			"name": "XMLClassifier",
			"type": "json",
			"default": "{\n  \"Classification\": {},\n  \"RowTag\": {}\n}",
			"description": "An <code>XMLClassifier</code> object with updated fields.",
			"routing": {
				"send": {
					"property": "XMLClassifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Classifier"
					]
				}
			}
		},
		{
			"displayName": "JSON Classifier",
			"name": "JsonClassifier",
			"type": "json",
			"default": "{\n  \"JsonPath\": {}\n}",
			"description": "A <code>JsonClassifier</code> object with updated fields.",
			"routing": {
				"send": {
					"property": "JsonClassifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Classifier"
					]
				}
			}
		},
		{
			"displayName": "CSV Classifier",
			"name": "CsvClassifier",
			"type": "json",
			"default": "{\n  \"Delimiter\": {},\n  \"QuoteSymbol\": {},\n  \"ContainsHeader\": {},\n  \"Header\": {},\n  \"DisableValueTrimming\": {},\n  \"AllowSingleColumn\": {},\n  \"CustomDatatypeConfigured\": {},\n  \"CustomDatatypes\": {}\n}",
			"description": "A <code>CsvClassifier</code> object with updated fields.",
			"routing": {
				"send": {
					"property": "CsvClassifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Classifier"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Classifier"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Column Statistics For Partition"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UpdateColumnStatisticsForPartition",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Update Column Statistics For Partition",
					"value": "AWSGlue.UpdateColumnStatisticsForPartition"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Column Statistics For Partition"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Column Statistics For Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the catalog database where the partitions reside.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Column Statistics For Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the partitions' table.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Column Statistics For Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Partition Values",
			"name": "PartitionValues",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of partition values identifying the partition.",
			"routing": {
				"send": {
					"property": "PartitionValues",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Column Statistics For Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Column Statistics List",
			"name": "ColumnStatisticsList",
			"type": "json",
			"default": "[\n  {\n    \"ColumnType\": {},\n    \"AnalyzedTime\": {},\n    \"StatisticsData\": {}\n  }\n]",
			"description": "A list of the column statistics.",
			"routing": {
				"send": {
					"property": "ColumnStatisticsList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Column Statistics For Partition"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Column Statistics For Partition"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Column Statistics For Table"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UpdateColumnStatisticsForTable",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Update Column Statistics For Table",
					"value": "AWSGlue.UpdateColumnStatisticsForTable"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Column Statistics For Table"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the partitions in question reside. If none is supplied, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Column Statistics For Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the catalog database where the partitions reside.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Column Statistics For Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the partitions' table.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Column Statistics For Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Column Statistics List",
			"name": "ColumnStatisticsList",
			"type": "json",
			"default": "[\n  {\n    \"ColumnType\": {},\n    \"AnalyzedTime\": {},\n    \"StatisticsData\": {}\n  }\n]",
			"description": "A list of the column statistics.",
			"routing": {
				"send": {
					"property": "ColumnStatisticsList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Column Statistics For Table"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Column Statistics For Table"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UpdateConnection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connection"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UpdateConnection",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Update Connection",
					"value": "AWSGlue.UpdateConnection"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connection"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog in which the connection resides. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the connection definition to update.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connection Input",
			"name": "ConnectionInput",
			"type": "json",
			"default": "{\n  \"Description\": {},\n  \"ConnectionType\": {},\n  \"MatchCriteria\": {},\n  \"ConnectionProperties\": {},\n  \"PhysicalConnectionRequirements\": {}\n}",
			"description": "A <code>ConnectionInput</code> object that redefines the connection in question.",
			"routing": {
				"send": {
					"property": "ConnectionInput",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connection"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UpdateCrawler",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UpdateCrawler",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Update Crawler",
					"value": "AWSGlue.UpdateCrawler"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "Name of the new crawler.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "Role",
			"type": "string",
			"default": "",
			"description": "The IAM role or Amazon Resource Name (ARN) of an IAM role that is used by the new crawler to access customer resources.",
			"routing": {
				"send": {
					"property": "Role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler"
					]
				}
			}
		},
		{
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The Glue database where results are stored, such as: <code>arn:aws:daylight:us-east-1::database/sometable/*</code>.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the new crawler.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler"
					]
				}
			}
		},
		{
			"displayName": "Targets",
			"name": "Targets",
			"type": "json",
			"default": "{\n  \"S3Targets\": [\n    {\n      \"Path\": {},\n      \"Exclusions\": {},\n      \"ConnectionName\": {},\n      \"SampleSize\": {},\n      \"EventQueueArn\": {},\n      \"DlqEventQueueArn\": {}\n    }\n  ],\n  \"JdbcTargets\": {},\n  \"MongoDBTargets\": {},\n  \"DynamoDBTargets\": {},\n  \"CatalogTargets\": {},\n  \"DeltaTargets\": {}\n}",
			"description": "A list of targets to crawl.",
			"routing": {
				"send": {
					"property": "Targets",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler"
					]
				}
			}
		},
		{
			"displayName": "Schedule",
			"name": "Schedule",
			"type": "string",
			"default": "",
			"description": "A <code>cron</code> expression used to specify the schedule (see <a href=\"https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html\">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.",
			"routing": {
				"send": {
					"property": "Schedule",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler"
					]
				}
			}
		},
		{
			"displayName": "Classifiers",
			"name": "Classifiers",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of custom classifiers that the user has registered. By default, all built-in classifiers are included in a crawl, but these custom classifiers always override the default classifiers for a given classification.",
			"routing": {
				"send": {
					"property": "Classifiers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler"
					]
				}
			}
		},
		{
			"displayName": "Table Prefix",
			"name": "TablePrefix",
			"type": "string",
			"default": "",
			"description": "The table prefix used for catalog tables that are created.",
			"routing": {
				"send": {
					"property": "TablePrefix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler"
					]
				}
			}
		},
		{
			"displayName": "Schema Change Policy",
			"name": "SchemaChangePolicy",
			"type": "json",
			"default": "{\n  \"DeleteBehavior\": {}\n}",
			"description": "The policy for the crawler's update and deletion behavior.",
			"routing": {
				"send": {
					"property": "SchemaChangePolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler"
					]
				}
			}
		},
		{
			"displayName": "Recrawl Policy",
			"name": "RecrawlPolicy",
			"type": "json",
			"default": "{}",
			"description": "A policy that specifies whether to crawl the entire dataset again, or to crawl only folders that were added since the last crawler run.",
			"routing": {
				"send": {
					"property": "RecrawlPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler"
					]
				}
			}
		},
		{
			"displayName": "Lineage Configuration",
			"name": "LineageConfiguration",
			"type": "json",
			"default": "{}",
			"description": "Specifies data lineage configuration settings for the crawler.",
			"routing": {
				"send": {
					"property": "LineageConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler"
					]
				}
			}
		},
		{
			"displayName": "Lake Formation Configuration",
			"name": "LakeFormationConfiguration",
			"type": "json",
			"default": "{\n  \"AccountId\": {}\n}",
			"description": "Specifies Lake Formation configuration settings for the crawler.",
			"routing": {
				"send": {
					"property": "LakeFormationConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler"
					]
				}
			}
		},
		{
			"displayName": "Configuration",
			"name": "Configuration",
			"type": "string",
			"default": "",
			"description": "Crawler configuration information. This versioned JSON string allows users to specify aspects of a crawler's behavior. For more information, see <a href=\"https://docs.aws.amazon.com/glue/latest/dg/crawler-configuration.html\">Setting crawler configuration options</a>.",
			"routing": {
				"send": {
					"property": "Configuration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler"
					]
				}
			}
		},
		{
			"displayName": "Crawler Security Configuration",
			"name": "CrawlerSecurityConfiguration",
			"type": "string",
			"default": "",
			"description": "The name of the <code>SecurityConfiguration</code> structure to be used by this crawler.",
			"routing": {
				"send": {
					"property": "CrawlerSecurityConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler Schedule"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UpdateCrawlerSchedule",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Update Crawler Schedule",
					"value": "AWSGlue.UpdateCrawlerSchedule"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler Schedule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Crawler Name",
			"name": "CrawlerName",
			"type": "string",
			"default": "",
			"description": "The name of the crawler whose schedule to update.",
			"routing": {
				"send": {
					"property": "CrawlerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler Schedule"
					]
				}
			}
		},
		{
			"displayName": "Schedule",
			"name": "Schedule",
			"type": "string",
			"default": "",
			"description": "The updated <code>cron</code> expression used to specify the schedule (see <a href=\"https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html\">Time-Based Schedules for Jobs and Crawlers</a>. For example, to run something every day at 12:15 UTC, you would specify: <code>cron(15 12 * * ? *)</code>.",
			"routing": {
				"send": {
					"property": "Schedule",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler Schedule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Crawler Schedule"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Data Quality Ruleset"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UpdateDataQualityRuleset",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Update Data Quality Ruleset",
					"value": "AWSGlue.UpdateDataQualityRuleset"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Data Quality Ruleset"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the data quality ruleset.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Data Quality Ruleset"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the ruleset.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Data Quality Ruleset"
					]
				}
			}
		},
		{
			"displayName": "Ruleset",
			"name": "Ruleset",
			"type": "string",
			"default": "",
			"description": "A Data Quality Definition Language (DQDL) ruleset. For more information, see the Glue developer guide.",
			"routing": {
				"send": {
					"property": "Ruleset",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Data Quality Ruleset"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Data Quality Ruleset"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UpdateDatabase",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Database"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UpdateDatabase",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Update Database",
					"value": "AWSGlue.UpdateDatabase"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Database"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog in which the metadata database resides. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Database"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the database to update in the catalog. For Hive compatibility, this is folded to lowercase.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Database"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Input",
			"name": "DatabaseInput",
			"type": "json",
			"default": "{\n  \"Description\": {},\n  \"LocationUri\": {},\n  \"Parameters\": {},\n  \"CreateTableDefaultPermissions\": {},\n  \"TargetDatabase\": {},\n  \"FederatedDatabase\": {}\n}",
			"description": "A <code>DatabaseInput</code> object specifying the new definition of the metadata database in the catalog.",
			"routing": {
				"send": {
					"property": "DatabaseInput",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Database"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Database"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UpdateDevEndpoint",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UpdateDevEndpoint",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Update Dev Endpoint",
					"value": "AWSGlue.UpdateDevEndpoint"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dev Endpoint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Endpoint Name",
			"name": "EndpointName",
			"type": "string",
			"default": "",
			"description": "The name of the <code>DevEndpoint</code> to be updated.",
			"routing": {
				"send": {
					"property": "EndpointName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Public Key",
			"name": "PublicKey",
			"type": "string",
			"default": "",
			"description": "The public key for the <code>DevEndpoint</code> to use.",
			"routing": {
				"send": {
					"property": "PublicKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Add Public Keys",
			"name": "AddPublicKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of public keys for the <code>DevEndpoint</code> to use.",
			"routing": {
				"send": {
					"property": "AddPublicKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Delete Public Keys",
			"name": "DeletePublicKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of public keys to be deleted from the <code>DevEndpoint</code>.",
			"routing": {
				"send": {
					"property": "DeletePublicKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Custom Libraries",
			"name": "CustomLibraries",
			"type": "json",
			"default": "{\n  \"ExtraJarsS3Path\": {}\n}",
			"description": "Custom Python or Java libraries to be loaded in the <code>DevEndpoint</code>.",
			"routing": {
				"send": {
					"property": "CustomLibraries",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Update Etl Libraries",
			"name": "UpdateEtlLibraries",
			"type": "boolean",
			"default": true,
			"description": " <code>True</code> if the list of custom libraries to be loaded in the development endpoint needs to be updated, or <code>False</code> if otherwise.",
			"routing": {
				"send": {
					"property": "UpdateEtlLibraries",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Delete Arguments",
			"name": "DeleteArguments",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of argument keys to be deleted from the map of arguments used to configure the <code>DevEndpoint</code>.",
			"routing": {
				"send": {
					"property": "DeleteArguments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Add Arguments",
			"name": "AddArguments",
			"type": "json",
			"default": "{}",
			"description": "<p>The map of arguments to add the map of arguments used to configure the <code>DevEndpoint</code>.</p> <p>Valid arguments are:</p> <ul> <li> <p> <code>\"--enable-glue-datacatalog\": \"\"</code> </p> </li> </ul> <p>You can specify a version of Python support for development endpoints by using the <code>Arguments</code> parameter in the <code>CreateDevEndpoint</code> or <code>UpdateDevEndpoint</code> APIs. If no arguments are provided, the version defaults to Python 2.</p>",
			"routing": {
				"send": {
					"property": "AddArguments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dev Endpoint"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UpdateJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UpdateJob",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Update Job",
					"value": "AWSGlue.UpdateJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Name",
			"name": "JobName",
			"type": "string",
			"default": "",
			"description": "The name of the job definition to update.",
			"routing": {
				"send": {
					"property": "JobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Update",
			"name": "JobUpdate",
			"type": "json",
			"default": "{\n  \"LogUri\": {},\n  \"Role\": {},\n  \"ExecutionProperty\": {},\n  \"Command\": {},\n  \"DefaultArguments\": {},\n  \"NonOverridableArguments\": {},\n  \"Connections\": {},\n  \"MaxRetries\": {},\n  \"AllocatedCapacity\": {},\n  \"Timeout\": {},\n  \"MaxCapacity\": {},\n  \"WorkerType\": {},\n  \"NumberOfWorkers\": {},\n  \"SecurityConfiguration\": {},\n  \"NotificationProperty\": {},\n  \"GlueVersion\": {},\n  \"CodeGenConfigurationNodes\": {},\n  \"ExecutionClass\": {},\n  \"SourceControlDetails\": {}\n}",
			"description": "Specifies the values with which to update the job definition. Unspecified configuration is removed or reset to default values.",
			"routing": {
				"send": {
					"property": "JobUpdate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job From Source Control"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UpdateJobFromSourceControl",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Update Job From Source Control",
					"value": "AWSGlue.UpdateJobFromSourceControl"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job From Source Control"
					]
				}
			}
		},
		{
			"displayName": "Job Name",
			"name": "JobName",
			"type": "string",
			"default": "",
			"description": "The name of the Glue job to be synchronized to or from the remote repository.",
			"routing": {
				"send": {
					"property": "JobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job From Source Control"
					]
				}
			}
		},
		{
			"displayName": "Provider",
			"name": "Provider",
			"type": "options",
			"default": "GITHUB",
			"description": "The provider for the remote repository.",
			"options": [
				{
					"name": "GITHUB",
					"value": "GITHUB"
				},
				{
					"name": "AWS CODE COMMIT",
					"value": "AWS_CODE_COMMIT"
				}
			],
			"routing": {
				"send": {
					"property": "Provider",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job From Source Control"
					]
				}
			}
		},
		{
			"displayName": "Repository Name",
			"name": "RepositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the remote repository that contains the job artifacts.",
			"routing": {
				"send": {
					"property": "RepositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job From Source Control"
					]
				}
			}
		},
		{
			"displayName": "Repository Owner",
			"name": "RepositoryOwner",
			"type": "string",
			"default": "",
			"description": "The owner of the remote repository that contains the job artifacts.",
			"routing": {
				"send": {
					"property": "RepositoryOwner",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job From Source Control"
					]
				}
			}
		},
		{
			"displayName": "Branch Name",
			"name": "BranchName",
			"type": "string",
			"default": "",
			"description": "An optional branch in the remote repository.",
			"routing": {
				"send": {
					"property": "BranchName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job From Source Control"
					]
				}
			}
		},
		{
			"displayName": "Folder",
			"name": "Folder",
			"type": "string",
			"default": "",
			"description": "An optional folder in the remote repository.",
			"routing": {
				"send": {
					"property": "Folder",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job From Source Control"
					]
				}
			}
		},
		{
			"displayName": "Commit ID",
			"name": "CommitId",
			"type": "string",
			"default": "",
			"description": "A commit ID for a commit in the remote repository.",
			"routing": {
				"send": {
					"property": "CommitId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job From Source Control"
					]
				}
			}
		},
		{
			"displayName": "Auth Strategy",
			"name": "AuthStrategy",
			"type": "options",
			"default": "PERSONAL_ACCESS_TOKEN",
			"description": "The type of authentication, which can be an authentication token stored in Amazon Web Services Secrets Manager, or a personal access token.",
			"options": [
				{
					"name": "PERSONAL ACCESS TOKEN",
					"value": "PERSONAL_ACCESS_TOKEN"
				},
				{
					"name": "AWS SECRETS MANAGER",
					"value": "AWS_SECRETS_MANAGER"
				}
			],
			"routing": {
				"send": {
					"property": "AuthStrategy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job From Source Control"
					]
				}
			}
		},
		{
			"displayName": "Auth Token",
			"name": "AuthToken",
			"type": "string",
			"default": "",
			"description": "The value of the authorization token.",
			"routing": {
				"send": {
					"property": "AuthToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job From Source Control"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job From Source Control"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UpdateMLTransform",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update ML Transform"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UpdateMLTransform",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Update ML Transform",
					"value": "AWSGlue.UpdateMLTransform"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update ML Transform"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Transform ID",
			"name": "TransformId",
			"type": "string",
			"default": "",
			"description": "A unique identifier that was generated when the transform was created.",
			"routing": {
				"send": {
					"property": "TransformId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The unique name that you gave the transform when you created it.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the transform. The default is an empty string.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Parameters",
			"name": "Parameters",
			"type": "json",
			"default": "{\n  \"FindMatchesParameters\": {}\n}",
			"description": "The configuration parameters that are specific to the transform type (algorithm) used. Conditionally dependent on the transform type.",
			"routing": {
				"send": {
					"property": "Parameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "Role",
			"type": "string",
			"default": "",
			"description": "The name or Amazon Resource Name (ARN) of the IAM role with the required permissions.",
			"routing": {
				"send": {
					"property": "Role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Glue Version",
			"name": "GlueVersion",
			"type": "string",
			"default": "",
			"description": "This value determines which version of Glue this machine learning transform is compatible with. Glue 1.0 is recommended for most customers. If the value is not set, the Glue compatibility defaults to Glue 0.9. For more information, see <a href=\"https://docs.aws.amazon.com/glue/latest/dg/release-notes.html#release-notes-versions\">Glue Versions</a> in the developer guide.",
			"routing": {
				"send": {
					"property": "GlueVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Max Capacity",
			"name": "MaxCapacity",
			"type": "number",
			"default": 0,
			"description": "<p>The number of Glue data processing units (DPUs) that are allocated to task runs for this transform. You can allocate from 2 to 100 DPUs; the default is 10. A DPU is a relative measure of processing power that consists of 4 vCPUs of compute capacity and 16 GB of memory. For more information, see the <a href=\"https://aws.amazon.com/glue/pricing/\">Glue pricing page</a>. </p> <p>When the <code>WorkerType</code> field is set to a value other than <code>Standard</code>, the <code>MaxCapacity</code> field is set automatically and becomes read-only.</p>",
			"routing": {
				"send": {
					"property": "MaxCapacity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Worker Type",
			"name": "WorkerType",
			"type": "options",
			"default": "Standard",
			"description": "<p>The type of predefined worker that is allocated when this task runs. Accepts a value of Standard, G.1X, or G.2X.</p> <ul> <li> <p>For the <code>Standard</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 50GB disk, and 2 executors per worker.</p> </li> <li> <p>For the <code>G.1X</code> worker type, each worker provides 4 vCPU, 16 GB of memory and a 64GB disk, and 1 executor per worker.</p> </li> <li> <p>For the <code>G.2X</code> worker type, each worker provides 8 vCPU, 32 GB of memory and a 128GB disk, and 1 executor per worker.</p> </li> </ul>",
			"options": [
				{
					"name": "Standard",
					"value": "Standard"
				},
				{
					"name": "G 1 X",
					"value": "G.1X"
				},
				{
					"name": "G 2 X",
					"value": "G.2X"
				},
				{
					"name": "G 025 X",
					"value": "G.025X"
				}
			],
			"routing": {
				"send": {
					"property": "WorkerType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Number Of Workers",
			"name": "NumberOfWorkers",
			"type": "number",
			"default": 0,
			"description": "The number of workers of a defined <code>workerType</code> that are allocated when this task runs.",
			"routing": {
				"send": {
					"property": "NumberOfWorkers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Timeout",
			"name": "Timeout",
			"type": "number",
			"default": 0,
			"description": "The timeout for a task run for this transform in minutes. This is the maximum time that a task run for this transform can consume resources before it is terminated and enters <code>TIMEOUT</code> status. The default is 2,880 minutes (48 hours).",
			"routing": {
				"send": {
					"property": "Timeout",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Max Retries",
			"name": "MaxRetries",
			"type": "number",
			"default": 0,
			"description": "The maximum number of times to retry a task for this transform after a task run fails.",
			"routing": {
				"send": {
					"property": "MaxRetries",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update ML Transform"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update ML Transform"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UpdatePartition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Partition"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UpdatePartition",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Update Partition",
					"value": "AWSGlue.UpdatePartition"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Partition"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the partition to be updated resides. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the catalog database in which the table in question resides.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the table in which the partition to be updated is located.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Partition Value List",
			"name": "PartitionValueList",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "List of partition key values that define the partition to update.",
			"routing": {
				"send": {
					"property": "PartitionValueList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Partition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Partition Input",
			"name": "PartitionInput",
			"type": "json",
			"default": "{\n  \"Values\": [\n    null\n  ],\n  \"LastAccessTime\": {},\n  \"StorageDescriptor\": {},\n  \"Parameters\": {},\n  \"LastAnalyzedTime\": {}\n}",
			"description": "<p>The new partition object to update the partition to.</p> <p>The <code>Values</code> property can't be changed. If you want to change the partition key values for a partition, delete and recreate the partition.</p>",
			"routing": {
				"send": {
					"property": "PartitionInput",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Partition"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Partition"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UpdateRegistry",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Registry"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UpdateRegistry",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Update Registry",
					"value": "AWSGlue.UpdateRegistry"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Registry"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Registry ID",
			"name": "RegistryId",
			"type": "json",
			"default": "{\n  \"RegistryArn\": {}\n}",
			"description": "This is a wrapper structure that may contain the registry name and Amazon Resource Name (ARN).",
			"routing": {
				"send": {
					"property": "RegistryId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Registry"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the registry. If description is not provided, this field will not be updated.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Registry"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Registry"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UpdateSchema",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Schema"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UpdateSchema",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Update Schema",
					"value": "AWSGlue.UpdateSchema"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Schema"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Schema ID",
			"name": "SchemaId",
			"type": "json",
			"default": "{\n  \"SchemaName\": {},\n  \"RegistryName\": {}\n}",
			"description": "<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. One of <code>SchemaArn</code> or <code>SchemaName</code> has to be provided.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "SchemaId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Schema"
					]
				}
			}
		},
		{
			"displayName": "Schema Version Number",
			"name": "SchemaVersionNumber",
			"type": "json",
			"default": "{\n  \"VersionNumber\": {}\n}",
			"description": "Version number required for check pointing. One of <code>VersionNumber</code> or <code>Compatibility</code> has to be provided.",
			"routing": {
				"send": {
					"property": "SchemaVersionNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Schema"
					]
				}
			}
		},
		{
			"displayName": "Compatibility",
			"name": "Compatibility",
			"type": "options",
			"default": "NONE",
			"description": "The new compatibility setting for the schema.",
			"options": [
				{
					"name": "NONE",
					"value": "NONE"
				},
				{
					"name": "DISABLED",
					"value": "DISABLED"
				},
				{
					"name": "BACKWARD",
					"value": "BACKWARD"
				},
				{
					"name": "BACKWARD ALL",
					"value": "BACKWARD_ALL"
				},
				{
					"name": "FORWARD",
					"value": "FORWARD"
				},
				{
					"name": "FORWARD ALL",
					"value": "FORWARD_ALL"
				},
				{
					"name": "FULL",
					"value": "FULL"
				},
				{
					"name": "FULL ALL",
					"value": "FULL_ALL"
				}
			],
			"routing": {
				"send": {
					"property": "Compatibility",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Schema"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The new description for the schema.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Schema"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Schema"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Source Control From Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UpdateSourceControlFromJob",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Update Source Control From Job",
					"value": "AWSGlue.UpdateSourceControlFromJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Source Control From Job"
					]
				}
			}
		},
		{
			"displayName": "Job Name",
			"name": "JobName",
			"type": "string",
			"default": "",
			"description": "The name of the Glue job to be synchronized to or from the remote repository.",
			"routing": {
				"send": {
					"property": "JobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Source Control From Job"
					]
				}
			}
		},
		{
			"displayName": "Provider",
			"name": "Provider",
			"type": "options",
			"default": "GITHUB",
			"description": "The provider for the remote repository.",
			"options": [
				{
					"name": "GITHUB",
					"value": "GITHUB"
				},
				{
					"name": "AWS CODE COMMIT",
					"value": "AWS_CODE_COMMIT"
				}
			],
			"routing": {
				"send": {
					"property": "Provider",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Source Control From Job"
					]
				}
			}
		},
		{
			"displayName": "Repository Name",
			"name": "RepositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the remote repository that contains the job artifacts.",
			"routing": {
				"send": {
					"property": "RepositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Source Control From Job"
					]
				}
			}
		},
		{
			"displayName": "Repository Owner",
			"name": "RepositoryOwner",
			"type": "string",
			"default": "",
			"description": "The owner of the remote repository that contains the job artifacts.",
			"routing": {
				"send": {
					"property": "RepositoryOwner",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Source Control From Job"
					]
				}
			}
		},
		{
			"displayName": "Branch Name",
			"name": "BranchName",
			"type": "string",
			"default": "",
			"description": "An optional branch in the remote repository.",
			"routing": {
				"send": {
					"property": "BranchName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Source Control From Job"
					]
				}
			}
		},
		{
			"displayName": "Folder",
			"name": "Folder",
			"type": "string",
			"default": "",
			"description": "An optional folder in the remote repository.",
			"routing": {
				"send": {
					"property": "Folder",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Source Control From Job"
					]
				}
			}
		},
		{
			"displayName": "Commit ID",
			"name": "CommitId",
			"type": "string",
			"default": "",
			"description": "A commit ID for a commit in the remote repository.",
			"routing": {
				"send": {
					"property": "CommitId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Source Control From Job"
					]
				}
			}
		},
		{
			"displayName": "Auth Strategy",
			"name": "AuthStrategy",
			"type": "options",
			"default": "PERSONAL_ACCESS_TOKEN",
			"description": "The type of authentication, which can be an authentication token stored in Amazon Web Services Secrets Manager, or a personal access token.",
			"options": [
				{
					"name": "PERSONAL ACCESS TOKEN",
					"value": "PERSONAL_ACCESS_TOKEN"
				},
				{
					"name": "AWS SECRETS MANAGER",
					"value": "AWS_SECRETS_MANAGER"
				}
			],
			"routing": {
				"send": {
					"property": "AuthStrategy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Source Control From Job"
					]
				}
			}
		},
		{
			"displayName": "Auth Token",
			"name": "AuthToken",
			"type": "string",
			"default": "",
			"description": "The value of the authorization token.",
			"routing": {
				"send": {
					"property": "AuthToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Source Control From Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Source Control From Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UpdateTable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UpdateTable",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Update Table",
					"value": "AWSGlue.UpdateTable"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the table resides. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the catalog database in which the table resides. For Hive compatibility, this name is entirely lowercase.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Input",
			"name": "TableInput",
			"type": "json",
			"default": "{\n  \"Description\": {},\n  \"Owner\": {},\n  \"LastAccessTime\": {},\n  \"LastAnalyzedTime\": {},\n  \"Retention\": {},\n  \"StorageDescriptor\": {},\n  \"PartitionKeys\": {},\n  \"ViewOriginalText\": {},\n  \"ViewExpandedText\": {},\n  \"TableType\": {},\n  \"Parameters\": {},\n  \"TargetTable\": {}\n}",
			"description": "An updated <code>TableInput</code> object to define the metadata table in the catalog.",
			"routing": {
				"send": {
					"property": "TableInput",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table"
					]
				}
			}
		},
		{
			"displayName": "Skip Archive",
			"name": "SkipArchive",
			"type": "boolean",
			"default": true,
			"description": "By default, <code>UpdateTable</code> always creates an archived version of the table before updating it. However, if <code>skipArchive</code> is set to true, <code>UpdateTable</code> does not create the archived version.",
			"routing": {
				"send": {
					"property": "SkipArchive",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table"
					]
				}
			}
		},
		{
			"displayName": "Transaction ID",
			"name": "TransactionId",
			"type": "string",
			"default": "",
			"description": "The transaction ID at which to update the table contents. ",
			"routing": {
				"send": {
					"property": "TransactionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table"
					]
				}
			}
		},
		{
			"displayName": "Version ID",
			"name": "VersionId",
			"type": "string",
			"default": "",
			"description": "The version ID at which to update the table contents. ",
			"routing": {
				"send": {
					"property": "VersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UpdateTrigger",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Trigger"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UpdateTrigger",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Update Trigger",
					"value": "AWSGlue.UpdateTrigger"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Trigger"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the trigger to update.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Trigger"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Trigger Update",
			"name": "TriggerUpdate",
			"type": "json",
			"default": "{\n  \"Description\": {},\n  \"Schedule\": {},\n  \"Actions\": {},\n  \"Predicate\": {},\n  \"EventBatchingCondition\": {}\n}",
			"description": "The new values with which to update the trigger.",
			"routing": {
				"send": {
					"property": "TriggerUpdate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Trigger"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Trigger"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Defined Function"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UpdateUserDefinedFunction",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Update User Defined Function",
					"value": "AWSGlue.UpdateUserDefinedFunction"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Defined Function"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the Data Catalog where the function to be updated is located. If none is provided, the Amazon Web Services account ID is used by default.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Defined Function"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the catalog database where the function to be updated is located.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Defined Function"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Function Name",
			"name": "FunctionName",
			"type": "string",
			"default": "",
			"description": "The name of the function.",
			"routing": {
				"send": {
					"property": "FunctionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Defined Function"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Function Input",
			"name": "FunctionInput",
			"type": "json",
			"default": "{\n  \"ClassName\": {},\n  \"OwnerName\": {},\n  \"OwnerType\": {},\n  \"ResourceUris\": {}\n}",
			"description": "A <code>FunctionInput</code> object that redefines the function in the Data Catalog.",
			"routing": {
				"send": {
					"property": "FunctionInput",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Defined Function"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Defined Function"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSGlue.UpdateWorkflow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workflow"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSGlue.UpdateWorkflow",
			"type": "options",
			"options": [
				{
					"name": "AWS Glue Update Workflow",
					"value": "AWSGlue.UpdateWorkflow"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workflow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "Name of the workflow to be updated.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workflow"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the workflow.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workflow"
					]
				}
			}
		},
		{
			"displayName": "Default Run Properties",
			"name": "DefaultRunProperties",
			"type": "json",
			"default": "{}",
			"description": "A collection of properties to be used as part of each execution of the workflow.",
			"routing": {
				"send": {
					"property": "DefaultRunProperties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workflow"
					]
				}
			}
		},
		{
			"displayName": "Max Concurrent Runs",
			"name": "MaxConcurrentRuns",
			"type": "number",
			"default": 0,
			"description": "You can use this parameter to prevent unwanted multiple updates to data, to control costs, or in some cases, to prevent exceeding the maximum number of concurrent runs of any of the component jobs. If you leave this parameter blank, there is no limit to the number of concurrent workflow runs.",
			"routing": {
				"send": {
					"property": "MaxConcurrentRuns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workflow"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workflow"
					]
				}
			}
		},
];
