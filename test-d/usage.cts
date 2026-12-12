import log = require('logxpert');

const level: log.LogLevel = 'debug';
log.setLevel(level);
log.info('hello', { user: 1 });
log.debug({ structured: 'object' });
log.error(new Error('boom'));
log.debug(() => 'lazy');
log.settings({ files: { folder: 'logs', prefix: 'api' } });
log.settings({ console: { colors: { debug: 'gray', silly: false } } });
log.settings({ console: false }); // file-only: silence the console
log.settings({ sanitize: false }); // pass messages through untouched
log.settings({ files: { filePattern: 'app-%datePattern%.log' } });
const child: log.ChildLogger = log.child({ service: 'api' });
child.warn('careful');
const inst: log.LogXpert = log.createLogger({ level: 'info' });
inst.close();
log.close();

// Express compatibility: the callable satisfies a standard RequestHandler shape,
// so `app.use(log)` type-checks without importing Express types.
type ExpressRequest = { method: string; url: string; originalUrl?: string };
type ExpressResponse = {
  statusCode: number;
  end: () => void;
  once: (event: string, listener: () => void) => void;
};
type ExpressNext = (err?: unknown) => void;
const expressHandler: (req: ExpressRequest, res: ExpressResponse, next: ExpressNext) => void = log;
void expressHandler;
