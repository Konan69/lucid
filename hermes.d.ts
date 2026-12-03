/**
 * React Native 0.88.1 enables Hermes V1, pinned in sdks/.hermesv1version to hermes-v260318099.0.5.
 * Its lib/VM/JSLib/Array.cpp registers findLast and findLastIndex beyond ES2022.
 * Keep this extension narrow; raising lib would also admit APIs missing on the phone.
 * https://github.com/facebook/hermes/blob/hermes-v260318099.0.5/lib/VM/JSLib/Array.cpp
 */
interface Array<T> {
  findLast: Array<T>['find']
  findLastIndex: Array<T>['findIndex']
}

interface ReadonlyArray<T> {
  findLast: ReadonlyArray<T>['find']
  findLastIndex: ReadonlyArray<T>['findIndex']
}
