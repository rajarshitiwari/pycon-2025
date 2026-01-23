# TwoSlash enables TypeScript hover information
# and errors in markdown code blocks
# More at https://shiki.style/packages/twoslash
import numpy as np
N = 1000
rr = np.random.random([N, N])
rr = 2 * rr - 1
eig, evec = np.linalg.eigh(rr)
print(eig.min(), eig.max())
