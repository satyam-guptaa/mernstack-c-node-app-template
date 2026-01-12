import app from './app'
import { Config } from './config/index'

const startServer = () => {
    const PORT = Config.PORT
    try {
        app.listen(PORT, () => console.log(`listening on port ${PORT}`))
    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}

startServer()
