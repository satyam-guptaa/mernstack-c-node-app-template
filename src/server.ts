import app from './app'
import { Config } from './config/index'
import logger from './config/logger'

const startServer = () => {
    const PORT = Config.PORT
    try {
        app.listen(PORT, () => {
            logger.info('Listening on port', { port: PORT })
            logger.error('Listening on port', { port: PORT })
        })
    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}

startServer()
