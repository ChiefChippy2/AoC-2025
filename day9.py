from matplotlib import pyplot

with open('input9.txt', 'r') as inp:
  a = inp.read()

lines = a.split('\n')

# fig = pyplot.figure(figsize=(10, 10))

ax, ay, bx, by =  map(int,input('Enter ax,ay,bx,by').split(','))
pX, pY = None, None
for line in lines:
  if line != '':
    x, y = map(int,line.split(','))
  if pX is None:
    pyplot.plot(x, y, marker='+')
  else:
    pyplot.plot([pX, x], [pY, y], linestyle='-', marker='x')
  pX, pY = x, y

pyplot.plot([ax, bx], [ay, ay], linestyle='-', color='red')
pyplot.plot([ax, ax], [ay, by], linestyle='-', color='red')
pyplot.plot([bx, bx], [ay, by], linestyle='-', color='red')
pyplot.plot([ax, bx], [by, by], linestyle='-', color='red')
pyplot.show()