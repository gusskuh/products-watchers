const gulp = require('gulp');
const cleanCSS = require('gulp-clean-css');
const concat = require('gulp-concat');
const uglify = require('gulp-uglify');
const babel = require('gulp-babel');
const imagemin = require('gulp-imagemin');
const inject = require('gulp-inject');

 
gulp.task('minify-css', () => {
  return gulp.src('style/*.css')
    .pipe(cleanCSS({compatibility: 'ie8'}))
    .pipe(concat('main.min.css'))
    .pipe(gulp.dest('dist/src'));
});



gulp.task('minify-js', () => {
  return gulp.src('js/**/*.js')
    .pipe(babel({
      presets: ['es2015']
    }))
    .pipe(uglify())
    .pipe(concat('main.min.js'))
    .pipe(gulp.dest('dist/src'));
});

gulp.task('minify-img', () => {
  return gulp.src('img/*')
  .pipe(imagemin())
  .pipe(gulp.dest('dist/img'))
})

gulp.task('watch', () => {
  gulp.watch('js/**/*.js', gulp.series('minify-js'));
  gulp.watch('style/**/*.css', gulp.series('minify-css'));
  gulp.watch('img/**/*', gulp.series('minify-img'));
 });

 gulp.task('inject', () => {
   return gulp.src('./*.html')
    .pipe(inject(gulp.src('./dist/src/main.min.css', {read: false}), 
    { starttag: '<!-- inject:head:{{ext}} -->',
      transform: function (filepath, file, i, length) {
      return '<link rel="stylesheet" href=".' + filepath.slice(5) + '"' + '/>';
    }}
    ))
    .pipe(inject(gulp.src(['./dist/src/main.min.js'], {read: false}),
    { 
    transform: function (filepath, file, i, length) {
    return '<script src=".' + filepath.slice(5) + '"' + '></script>';
  }}
    ))
    .pipe(gulp.dest('./dist'));
 })

 gulp.task('copy-files', () => {
    return gulp.src(['./robots.txt', './sitemap.xml'])
    .pipe(gulp.dest('./dist'))
 })

 gulp.task('default', gulp.series('watch'));
 gulp.task('build', gulp.series([
   'minify-css', 
   'minify-js', 
   'minify-img',
   'inject',
   'copy-files'
  ]));