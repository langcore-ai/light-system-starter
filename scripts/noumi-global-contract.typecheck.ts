import type {
	NoumiDatabase as RuntimeDatabase,
	NoumiDbCapabilities as RuntimeDbCapabilities,
	NoumiDbError as RuntimeDbError,
	NoumiDbFailure as RuntimeDbFailure,
	NoumiDbJson as RuntimeDbJson,
	NoumiDbOperationResult as RuntimeDbOperationResult,
	NoumiDbOperations as RuntimeDbOperations,
	NoumiDbResult as RuntimeDbResult,
	NoumiDbRow as RuntimeDbRow,
	NoumiDbScalar as RuntimeDbScalar,
	NoumiDbSuccess as RuntimeDbSuccess,
	NoumiSqlResultReference as RuntimeSqlResultReference,
	NoumiSqlTransactionStatement as RuntimeSqlTransactionStatement,
	NoumiSqlTransactionOptions as RuntimeSqlTransactionOptions,
	NoumiSqlTransactionStepResult as RuntimeSqlTransactionStepResult,
} from "./noumi-db-sdk";
import type {
	NoumiAppStorage as RuntimeAppStorage,
	NoumiAppStorageCopyOptions as RuntimeAppStorageCopyOptions,
	NoumiAppStorageFile as RuntimeAppStorageFile,
	NoumiAppStorageGetOptions as RuntimeAppStorageGetOptions,
	NoumiAppStorageListOptions as RuntimeAppStorageListOptions,
	NoumiAppStorageListPage as RuntimeAppStorageListPage,
	NoumiAppStorageObject as RuntimeAppStorageObject,
	NoumiAppStoragePutOptions as RuntimeAppStoragePutOptions,
	NoumiAppStorageRequestOptions as RuntimeAppStorageRequestOptions,
	NoumiFileCapabilities as RuntimeFileCapabilities,
	NoumiFileDownloadUrl as RuntimeFileDownloadUrl,
	NoumiFileDownloadUrlOptions as RuntimeFileDownloadUrlOptions,
	NoumiGeneratedFileDownloadOptions as RuntimeGeneratedFileDownloadOptions,
	NoumiFileInput as RuntimeFileInput,
	NoumiFileRange as RuntimeFileRange,
	NoumiFileTransportError as RuntimeFileTransportError,
} from "./noumi-app-storage";
import type {
	NoumiWorkspaceCopyOptions as RuntimeWorkspaceCopyOptions,
	NoumiWorkspaceCreateDirectoryOptions as RuntimeWorkspaceCreateDirectoryOptions,
	NoumiWorkspaceDownloadUrlOptions as RuntimeWorkspaceDownloadUrlOptions,
	NoumiWorkspaceEntry as RuntimeWorkspaceEntry,
	NoumiWorkspaceFile as RuntimeWorkspaceFile,
	NoumiWorkspaceFiles as RuntimeWorkspaceFiles,
	NoumiWorkspaceListOptions as RuntimeWorkspaceListOptions,
	NoumiWorkspaceListPage as RuntimeWorkspaceListPage,
	NoumiWorkspaceMoveOptions as RuntimeWorkspaceMoveOptions,
	NoumiWorkspaceReadOptions as RuntimeWorkspaceReadOptions,
	NoumiWorkspaceRemoveOptions as RuntimeWorkspaceRemoveOptions,
	NoumiWorkspaceRemoveResult as RuntimeWorkspaceRemoveResult,
	NoumiWorkspaceRequestOptions as RuntimeWorkspaceRequestOptions,
	NoumiWorkspaceTextFile as RuntimeWorkspaceTextFile,
	NoumiWorkspaceTextReadOptions as RuntimeWorkspaceTextReadOptions,
	NoumiWorkspaceWriteOptions as RuntimeWorkspaceWriteOptions,
} from "./noumi-workspace-files";
import type {
	NoumiOutsideDatabase as RuntimeOutsideDatabase,
	NoumiOutsideDbCapabilities as RuntimeOutsideDbCapabilities,
	NoumiOutsideDbFactory as RuntimeOutsideDbFactory,
	NoumiOutsideDbFailure as RuntimeOutsideDbFailure,
	NoumiOutsideDbInputValue as RuntimeOutsideDbInputValue,
	NoumiOutsideDbJson as RuntimeOutsideDbJson,
	NoumiOutsideDbResult as RuntimeOutsideDbResult,
	NoumiOutsideDbRow as RuntimeOutsideDbRow,
	NoumiOutsideDbSqlOptions as RuntimeOutsideDbSqlOptions,
	NoumiOutsideDbStatementResult as RuntimeOutsideDbStatementResult,
	NoumiOutsideDbSuccess as RuntimeOutsideDbSuccess,
	NoumiOutsideDbTaggedValue as RuntimeOutsideDbTaggedValue,
	NoumiOutsideDbTransportError as RuntimeOutsideDbTransportError,
	NoumiOutsideDbValue as RuntimeOutsideDbValue,
} from "./noumi-outside-db";

/** 判断两个公开类型是否双向兼容。 */
type IsEquivalent<Left, Right> = [Left] extends [Right]
	? [Right] extends [Left]
		? true
		: false
	: false;

/** 在编译期拒绝声明文件与 Runtime SDK 发生结构漂移。 */
type AssertEquivalent<Value extends true> = Value;

/** TS7.1 比较多层别名包裹的泛型返回时会丢失行参数；默认签名与任意行实例分别验证。 */
type OutsideDatabaseContract<
	Database extends { sql: (...args: never[]) => unknown },
> = {
	members: Omit<Database, "sql">;
	sqlParameters: Parameters<Database["sql"]>;
	sqlResult: ReturnType<Database["sql"]>;
};

declare const globalOutsideDatabase: Noumi.OutsideDatabase;
declare const runtimeOutsideDatabase: RuntimeOutsideDatabase;
declare const globalOutsideFactoryDatabase: ReturnType<Noumi.OutsideDbFactory>;
declare const runtimeOutsideFactoryDatabase: ReturnType<RuntimeOutsideDbFactory>;

/** 对任意合法行同时校验泛型约束、参数与结果，不能退化为只验证默认行。 */
type _OutsideSqlGenericMatches<Row extends Noumi.OutsideDbRow> = AssertEquivalent<
	IsEquivalent<
		typeof globalOutsideDatabase.sql<Row>,
		typeof runtimeOutsideDatabase.sql<Row>
	>
>;
type _OutsideFactorySqlGenericMatches<Row extends Noumi.OutsideDbRow> = AssertEquivalent<
	IsEquivalent<
		typeof globalOutsideFactoryDatabase.sql<Row>,
		typeof runtimeOutsideFactoryDatabase.sql<Row>
	>
>;

/** 负控：显式选择行类型后，不能悄悄返回未收窄的默认行。 */
type _OutsideSqlRejectsDefaultRow = AssertEquivalent<
	IsEquivalent<
		ReturnType<typeof globalOutsideDatabase.sql<{ id: string }>>,
		Promise<Noumi.OutsideDbResult>
	> extends false ? true : false
>;

/** App Storage 全局声明的完整公共结构。 */
type GlobalAppStorageContract = {
	capabilities: Noumi.FileCapabilities;
	input: Noumi.FileInput;
	range: Noumi.FileRange;
	download: Noumi.FileDownloadUrl;
	downloadOptions: Noumi.FileDownloadUrlOptions;
	generatedDownloadOptions: Noumi.GeneratedFileDownloadOptions;
	object: Noumi.AppStorageObject;
	file: Noumi.AppStorageFile;
	putOptions: Noumi.AppStoragePutOptions;
	getOptions: Noumi.AppStorageGetOptions;
	listOptions: Noumi.AppStorageListOptions;
	listPage: Noumi.AppStorageListPage;
	copyOptions: Noumi.AppStorageCopyOptions;
	requestOptions: Noumi.AppStorageRequestOptions;
	transportError: Noumi.FileTransportError;
	storage: Noumi.AppStorage;
};

/** Runtime App Storage SDK 的同一公共结构。 */
type RuntimeAppStorageContract = {
	capabilities: RuntimeFileCapabilities;
	input: RuntimeFileInput;
	range: RuntimeFileRange;
	download: RuntimeFileDownloadUrl;
	downloadOptions: RuntimeFileDownloadUrlOptions;
	generatedDownloadOptions: RuntimeGeneratedFileDownloadOptions;
	object: RuntimeAppStorageObject;
	file: RuntimeAppStorageFile;
	putOptions: RuntimeAppStoragePutOptions;
	getOptions: RuntimeAppStorageGetOptions;
	listOptions: RuntimeAppStorageListOptions;
	listPage: RuntimeAppStorageListPage;
	copyOptions: RuntimeAppStorageCopyOptions;
	requestOptions: RuntimeAppStorageRequestOptions;
	transportError: RuntimeFileTransportError;
	storage: RuntimeAppStorage;
};

/** Workspace Files 全局声明的完整公共结构。 */
type GlobalWorkspaceContract = {
	entry: Noumi.WorkspaceEntry;
	file: Noumi.WorkspaceFile;
	textFile: Noumi.WorkspaceTextFile;
	readOptions: Noumi.WorkspaceReadOptions;
	textReadOptions: Noumi.WorkspaceTextReadOptions;
	listOptions: Noumi.WorkspaceListOptions;
	listPage: Noumi.WorkspaceListPage;
	writeOptions: Noumi.WorkspaceWriteOptions;
	createDirectoryOptions: Noumi.WorkspaceCreateDirectoryOptions;
	moveOptions: Noumi.WorkspaceMoveOptions;
	copyOptions: Noumi.WorkspaceCopyOptions;
	removeOptions: Noumi.WorkspaceRemoveOptions;
	removeResult: Noumi.WorkspaceRemoveResult;
	downloadOptions: Noumi.WorkspaceDownloadUrlOptions;
	requestOptions: Noumi.WorkspaceRequestOptions;
	files: Noumi.WorkspaceFiles;
};

/** Runtime Workspace Files SDK 的同一公共结构。 */
type RuntimeWorkspaceContract = {
	entry: RuntimeWorkspaceEntry;
	file: RuntimeWorkspaceFile;
	textFile: RuntimeWorkspaceTextFile;
	readOptions: RuntimeWorkspaceReadOptions;
	textReadOptions: RuntimeWorkspaceTextReadOptions;
	listOptions: RuntimeWorkspaceListOptions;
	listPage: RuntimeWorkspaceListPage;
	writeOptions: RuntimeWorkspaceWriteOptions;
	createDirectoryOptions: RuntimeWorkspaceCreateDirectoryOptions;
	moveOptions: RuntimeWorkspaceMoveOptions;
	copyOptions: RuntimeWorkspaceCopyOptions;
	removeOptions: RuntimeWorkspaceRemoveOptions;
	removeResult: RuntimeWorkspaceRemoveResult;
	downloadOptions: RuntimeWorkspaceDownloadUrlOptions;
	requestOptions: RuntimeWorkspaceRequestOptions;
	files: RuntimeWorkspaceFiles;
};

/** 外部数据库全局声明的完整公共结构。 */
type GlobalOutsideDatabaseContract = {
	capabilities: Noumi.OutsideDbCapabilities;
	json: Noumi.OutsideDbJson;
	tagged: Noumi.OutsideDbTaggedValue;
	input: Noumi.OutsideDbInputValue;
	value: Noumi.OutsideDbValue;
	row: Noumi.OutsideDbRow;
	statement: Noumi.OutsideDbStatementResult<{ id: string }>;
	options: Noumi.OutsideDbSqlOptions;
	success: Noumi.OutsideDbSuccess<{ id: string }>;
	failure: Noumi.OutsideDbFailure;
	result: Noumi.OutsideDbResult<{ id: string }>;
	database: OutsideDatabaseContract<Noumi.OutsideDatabase>;
	factory: {
		members: Omit<Noumi.OutsideDbFactory, never>;
		parameters: Parameters<Noumi.OutsideDbFactory>;
		result: OutsideDatabaseContract<ReturnType<Noumi.OutsideDbFactory>>;
	};
	transportError: Noumi.OutsideDbTransportError;
};

/** Runtime 外部数据库 SDK 的同一公共结构。 */
type RuntimeOutsideDatabaseContract = {
	capabilities: RuntimeOutsideDbCapabilities;
	json: RuntimeOutsideDbJson;
	tagged: RuntimeOutsideDbTaggedValue;
	input: RuntimeOutsideDbInputValue;
	value: RuntimeOutsideDbValue;
	row: RuntimeOutsideDbRow;
	statement: RuntimeOutsideDbStatementResult<{ id: string }>;
	options: RuntimeOutsideDbSqlOptions;
	success: RuntimeOutsideDbSuccess<{ id: string }>;
	failure: RuntimeOutsideDbFailure;
	result: RuntimeOutsideDbResult<{ id: string }>;
	database: OutsideDatabaseContract<RuntimeOutsideDatabase>;
	factory: {
		members: Omit<RuntimeOutsideDbFactory, never>;
		parameters: Parameters<RuntimeOutsideDbFactory>;
		result: OutsideDatabaseContract<ReturnType<RuntimeOutsideDbFactory>>;
	};
	transportError: RuntimeOutsideDbTransportError;
};

/** 修改任一 Runtime 公开类型时，以下契约必须继续全部成立。 */
type _DatabaseScalarMatches = AssertEquivalent<
	IsEquivalent<Noumi.DbScalar, RuntimeDbScalar>
>;
type _DatabaseJsonMatches = AssertEquivalent<
	IsEquivalent<Noumi.DbJson, RuntimeDbJson>
>;
type _DatabaseRowMatches = AssertEquivalent<
	IsEquivalent<Noumi.DbRow, RuntimeDbRow>
>;
type _DatabaseCapabilitiesMatch = AssertEquivalent<
	IsEquivalent<Noumi.DbCapabilities, RuntimeDbCapabilities>
>;
type _DatabaseErrorMatches = AssertEquivalent<
	IsEquivalent<Noumi.DbError, RuntimeDbError>
>;
type _DatabaseSuccessMatches = AssertEquivalent<
	IsEquivalent<Noumi.DbSuccess<{ id: string }>, RuntimeDbSuccess<{ id: string }>>
>;
type _DatabaseFailureMatches = AssertEquivalent<
	IsEquivalent<Noumi.DbFailure, RuntimeDbFailure>
>;
type _DatabaseResultMatches = AssertEquivalent<
	IsEquivalent<Noumi.DbResult<{ id: string }>, RuntimeDbResult<{ id: string }>>
>;
type _DatabaseSdkWithoutOperationsMatches = AssertEquivalent<
	IsEquivalent<
		Omit<Noumi.Database, "operations">,
		Omit<RuntimeDatabase, "operations">
	>
>;
type _DatabaseOperationResultMatches = AssertEquivalent<
	IsEquivalent<
		Noumi.DbOperationResult<{ id: string }>,
		RuntimeDbOperationResult<{ id: string }>
	>
>;
type _DatabaseDefaultOperationGetMatches = AssertEquivalent<
	IsEquivalent<
		ReturnType<Noumi.DbOperations["get"]>,
		ReturnType<RuntimeDbOperations["get"]>
	>
>;
type _AppStorageContractMatches = AssertEquivalent<
	IsEquivalent<GlobalAppStorageContract, RuntimeAppStorageContract>
>;
type _WorkspaceContractMatches = AssertEquivalent<
	IsEquivalent<GlobalWorkspaceContract, RuntimeWorkspaceContract>
>;
type _OutsideDatabaseContractMatches = AssertEquivalent<
	IsEquivalent<GlobalOutsideDatabaseContract, RuntimeOutsideDatabaseContract>
>;

/** HTTP 类型必须与真实 Browser Runtime 保持双向兼容。 */
type HttpRequestContract = AssertEquivalent<IsEquivalent<Noumi.HttpRequest, import("./noumi-browser-runtime-client").NoumiHttpRequest>>;
type HttpResponseContract = AssertEquivalent<IsEquivalent<Noumi.HttpResponse, import("./noumi-browser-runtime-client").NoumiHttpResponse>>;

/** 原子 SQL 公共类型必须与实际 SDK 双向兼容。 */
type _SqlResultReferenceMatches = AssertEquivalent<IsEquivalent<Noumi.SqlResultReference, RuntimeSqlResultReference>>;
type _SqlTransactionStatementMatches = AssertEquivalent<IsEquivalent<Noumi.SqlTransactionStatement, RuntimeSqlTransactionStatement>>;
type _SqlTransactionOptionsMatches = AssertEquivalent<IsEquivalent<Noumi.SqlTransactionOptions, RuntimeSqlTransactionOptions>>;
type _SqlTransactionStepResultMatches = AssertEquivalent<IsEquivalent<Noumi.SqlTransactionStepResult, RuntimeSqlTransactionStepResult>>;
