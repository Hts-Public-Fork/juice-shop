// PR-delta shadow test (HTSOne BUG-401, temporary, do not merge).
import { type Request, type Response, type NextFunction } from 'express'
import { sequelize } from '../models'

export function prDeltaProbe () {
  return (req: Request, res: Response, next: NextFunction) => {
    const name = String(req.query.name ?? '')
    sequelize.query(`SELECT * FROM Products WHERE name = '${name}'`)
      .then(([rows]: any) => res.json(rows))
      .catch((error: Error) => { next(error) })
  }
}
