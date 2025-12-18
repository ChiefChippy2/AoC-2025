`date +"%e"`=~/\d+/;
$d=$&;
print"Enter Day [$d]: ";
$d=<>=~/\d+/?$&:$d;
print"Enter filename [input$d.txt]: ";
$b=<>=~/^\S+/?$&:"input$d.txt";
print`curl -o ./$b --cookie "session=\$AUTH" https://adventofcode.com/2025/day/$d/input`;
print'Update piston.sh? [Y/n]';
$c=<>;chomp$c;
if(($c=~/n/i)){die;}
print`sed -E 's/[0-9]+/$d/g' -i piston.sh`;
print`>> day$d.js`
