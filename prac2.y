%{
#include <stdio.h>
#include <string.h>

// Declare functions and external variables from Lex
extern int yylex();
extern int lc, wc, cc, sc, tc, kw, id;
int yyerror(const char *s);
%}

%%

input:
      /* empty */
    | input line
    ;

line:
      '\n'
    | WORD
    ;

%%

int main() {
    printf("Enter the input (Ctrl+D to end):\n");
    yyparse();   // YACC calls yylex() internally

    printf("\n--- Count Summary ---\n");
    printf("Lines      : %d\n", lc);
    printf("Spaces     : %d\n", sc);
    printf("Tabs       : %d\n", tc);
    printf("Characters : %d\n", cc);
    printf("Keywords   : %d\n", kw);
    printf("Identifiers: %d\n", id);

    return 0;
}

int yyerror(const char *s) {
    fprintf(stderr, "Error: %s\n", s);
    return 0;
}
